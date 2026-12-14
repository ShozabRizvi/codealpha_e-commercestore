import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';

interface RequestedOrderItem {
  productId: string;
  qty: number;
  size?: string;
}

export const addOrderItems = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id as string | undefined;
  const { orderItems, shippingAddress } = req.body as {
    orderItems?: RequestedOrderItem[];
    shippingAddress?: string;
  };

  if (!userId) {
    res.status(401).json({ message: 'Please sign in to place an order.' });
    return;
  }
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    res.status(400).json({ message: 'Your shopping bag is empty.' });
    return;
  }
  if (typeof shippingAddress !== 'string' || shippingAddress.trim().length < 8) {
    res.status(400).json({ message: 'Please provide a valid delivery address.' });
    return;
  }

  const invalidItem = orderItems.find((item) =>
    !item ||
    typeof item.productId !== 'string' ||
    !Number.isInteger(item.qty) ||
    item.qty < 1 ||
    item.qty > 20 ||
    (item.size !== undefined && typeof item.size !== 'string')
  );
  if (invalidItem) {
    res.status(400).json({ message: 'One or more cart items are invalid.' });
    return;
  }

  try {
    const createdOrder = await prisma.$transaction(async (transaction) => {
      const productIds = [...new Set(orderItems.map((item) => item.productId))];
      const products = await transaction.product.findMany({
        where: { id: { in: productIds } },
      });
      const productMap = new Map(products.map((product) => [product.id, product]));

      const quantitiesByProduct = new Map<string, number>();
      for (const item of orderItems) {
        quantitiesByProduct.set(
          item.productId,
          (quantitiesByProduct.get(item.productId) || 0) + item.qty
        );
      }

      for (const [productId, totalQty] of quantitiesByProduct) {
        const product = productMap.get(productId);
        if (!product) throw new Error(`PRODUCT_NOT_FOUND:${productId}`);
        if (product.countInStock < totalQty) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}`);
        }
      }

      const normalizedItems = orderItems.map((item) => {
        const product = productMap.get(item.productId)!;
        return {
          product,
          qty: item.qty,
          size: item.size?.trim() || null,
        };
      });

      const itemsPrice = normalizedItems.reduce(
        (sum, item) => sum + item.product.price * item.qty,
        0
      );
      const shippingPrice = itemsPrice > 0 && itemsPrice <= 100 ? 10 : 0;
      const taxPrice = Number((itemsPrice * 0.08).toFixed(2));
      const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

      const order = await transaction.order.create({
        data: {
          userId,
          shippingAddress: shippingAddress.trim(),
          shippingPrice,
          taxPrice,
          totalPrice,
          orderItems: {
            create: normalizedItems.map(({ product, qty, size }) => ({
              productId: product.id,
              name: product.name,
              qty,
              price: product.price,
              imageUrl: product.imageUrl,
              size,
            })),
          },
        },
        include: { orderItems: true },
      });

      for (const [productId, totalQty] of quantitiesByProduct) {
        await transaction.product.update({
          where: { id: productId },
          data: { countInStock: { decrement: totalQty } },
        });
      }

      return order;
    });

    res.status(201).json(createdOrder);
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (message.startsWith('PRODUCT_NOT_FOUND:')) {
      res.status(400).json({ message: 'A product in your bag is no longer available.' });
      return;
    }
    if (message.startsWith('INSUFFICIENT_STOCK:')) {
      res.status(409).json({ message: `${message.split(':')[1]} has insufficient stock for this quantity.` });
      return;
    }
    res.status(500).json({ message: 'Unable to save the order. Please try again.' });
  }
};

export const getOrderById = async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: {
      user: { select: { name: true, email: true } },
      orderItems: true,
    },
  });

  if (!order) {
    res.status(404).json({ message: 'Order not found.' });
    return;
  }
  if (order.userId !== req.user?.id && !req.user?.isAdmin) {
    res.status(403).json({ message: 'You do not have access to this order.' });
    return;
  }
  res.json(order);
};

export const updateOrderToPaid = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: { isPaid: true, paidAt: new Date() },
    });
    res.json(order);
  } catch {
    res.status(404).json({ message: 'Order not found.' });
  }
};

export const getMyOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id as string | undefined;
  if (!userId) {
    res.status(401).json({ message: 'Please sign in.' });
    return;
  }

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { orderItems: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json(orders);
};
