import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const keyword = typeof req.query.keyword === 'string' ? req.query.keyword.trim() : '';
  const products = await prisma.product.findMany({
    where: keyword ? { name: { contains: keyword } } : {},
    orderBy: { createdAt: 'desc' },
  });
  res.json(products);
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  const product = await prisma.product.findUnique({ where: { id: req.params.id } });
  if (!product) {
    res.status(404).json({ message: 'Product not found.' });
    return;
  }
  res.json(product);
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const { name, description, price, imageUrl, category, countInStock } = req.body;
  if (
    typeof name !== 'string' || !name.trim() ||
    typeof description !== 'string' ||
    typeof imageUrl !== 'string' ||
    typeof category !== 'string' ||
    !Number.isFinite(Number(price)) || Number(price) < 0 ||
    !Number.isInteger(Number(countInStock)) || Number(countInStock) < 0
  ) {
    res.status(400).json({ message: 'Please provide valid product details.' });
    return;
  }

  const product = await prisma.product.create({
    data: {
      name: name.trim(),
      description,
      price: Number(price),
      imageUrl,
      category,
      countInStock: Number(countInStock),
    },
  });
  res.status(201).json(product);
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  const { name, price, description, imageUrl, category, countInStock } = req.body;
  try {
    const updatedProduct = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        ...(typeof name === 'string' ? { name: name.trim() } : {}),
        ...(typeof price !== 'undefined' ? { price: Number(price) } : {}),
        ...(typeof description === 'string' ? { description } : {}),
        ...(typeof imageUrl === 'string' ? { imageUrl } : {}),
        ...(typeof category === 'string' ? { category } : {}),
        ...(typeof countInStock !== 'undefined' ? { countInStock: Number(countInStock) } : {}),
      },
    });
    res.json(updatedProduct);
  } catch {
    res.status(404).json({ message: 'Product not found.' });
  }
};
