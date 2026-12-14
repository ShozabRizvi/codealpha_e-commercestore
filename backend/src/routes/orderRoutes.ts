import express from 'express';
import {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  getMyOrders,
} from '../controllers/orderController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.use(protect);
router.post('/', addOrderItems);
router.get('/myorders', getMyOrders);
router.get('/:id', getOrderById);
// This route is for controlled administrative testing only; the store has no payment gateway.
router.put('/:id/pay', admin, updateOrderToPaid);

export default router;
