import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';

const generateToken = (id: string) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not configured.');
  return jwt.sign({ id }, secret, { expiresIn: '7d' });
};

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (typeof name !== 'string' || name.trim().length < 2) {
    res.status(400).json({ message: 'Please enter your name.' });
    return;
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ message: 'Please enter a valid email address.' });
    return;
  }
  if (typeof password !== 'string' || password.length < 8) {
    res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const userExists = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (userExists) {
    res.status(409).json({ message: 'An account with this email already exists.' });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    },
  });

  res.status(201).json({
    _id: user.id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user.id),
  });
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (typeof email !== 'string' || typeof password !== 'string') {
    res.status(400).json({ message: 'Please enter your email and password.' });
    return;
  }

  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
  });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401).json({ message: 'Invalid email or password.' });
    return;
  }

  res.json({
    _id: user.id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user.id),
  });
};

export const getUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  if (req.user) res.json(req.user);
  else res.status(404).json({ message: 'User not found.' });
};

export const updateUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user?.id) {
    res.status(404).json({ message: 'User not found.' });
    return;
  }

  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) {
    res.status(404).json({ message: 'User not found.' });
    return;
  }

  const data: { name?: string; email?: string; password?: string } = {};
  if (typeof req.body.name === 'string' && req.body.name.trim()) {
    data.name = req.body.name.trim();
  }
  if (typeof req.body.email === 'string' && req.body.email.trim()) {
    data.email = req.body.email.trim().toLowerCase();
  }
  if (typeof req.body.password === 'string' && req.body.password.length > 0) {
    if (req.body.password.length < 8) {
      res.status(400).json({ message: 'Password must contain at least 8 characters.' });
      return;
    }
    data.password = await bcrypt.hash(req.body.password, 12);
  }

  try {
    const updatedUser = await prisma.user.update({ where: { id: user.id }, data });
    res.json({
      _id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      token: generateToken(updatedUser.id),
    });
  } catch {
    res.status(409).json({ message: 'The email address may already be in use.' });
  }
};
