import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const keyword = req.query.keyword as string;
  const filter = keyword ? { name: { contains: keyword } } : {};
  
  const products = await prisma.product.findMany({
    where: filter
  });

  res.json(products);
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
  });

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// Admin route
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const product = await prisma.product.create({
    data: {
      name: 'Sample name',
      price: 0,
      description: 'Sample description',
      imageUrl: '/images/sample.jpg',
      category: 'Sample category',
      countInStock: 0,
      numReviews: 0,
    },
  });

  res.status(201).json(product);
};

// Admin route
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  const { name, price, description, imageUrl, category, countInStock } = req.body;

  try {
    const updatedProduct = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        name,
        price,
        description,
        imageUrl,
        category,
        countInStock,
      },
    });
    res.json(updatedProduct);
  } catch (error) {
    res.status(404).json({ message: 'Product not found' });
  }
};
