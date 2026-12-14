import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prisma';

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Please sign in to continue.' });
    return;
  }

  try {
    const token = authorization.slice('Bearer '.length);
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      res.status(500).json({ message: 'Authentication is not configured on the server.' });
      return;
    }

    const decoded = jwt.verify(token, secret) as { id?: string };
    if (!decoded.id) {
      res.status(401).json({ message: 'Your session is invalid. Please sign in again.' });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, name: true, email: true, isAdmin: true },
    });

    if (!user) {
      res.status(401).json({ message: 'Your account could not be verified.' });
      return;
    }

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Your session has expired. Please sign in again.' });
  }
};

export const admin = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (req.user?.isAdmin) {
    next();
    return;
  }
  res.status(403).json({ message: 'Administrator access is required.' });
};
