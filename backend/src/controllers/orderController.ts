import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';

export const addOrderItems = async (req: AuthRequest, res: Response): Promise<void> => {
  const {
    orderItems,
    shippingPrice,
    taxPrice,
    totalPrice,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400).json({ message: 'No order items' });
    return;
  } else {
    const createdOrder = await prisma.order.create({
      data: {
        userId: req.user.id,
        shippingPrice,
        taxPrice,
        totalPrice,
        orderItems: {
          create: orderItems.map((item: any) => ({
            productId: item.productId,
            name: item.name,
            qty: item.qty,
            price: item.price,
            imageUrl: item.imageUrl,
          })),
        },
      },
      include: {
        orderItems: true,
      }
    });

    res.status(201).json(createdOrder);
  }
};

export const getOrderById = async (req: AuthRequest, res: Response): Promise<void> => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: {
      user: {
        select: { name: true, email: true },
      },
      orderItems: true,
    },
  });

  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

export const updateOrderToPaid = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: {
        isPaid: true,
        paidAt: new Date(),
      },
    });
    res.json(order);
  } catch (error) {
    res.status(404).json({ message: 'Order not found' });
  }
};

export const getMyOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
  });
  res.json(orders);
};
