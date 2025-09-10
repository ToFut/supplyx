import express from 'express';
import { OrderController } from '../controllers/order.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = express.Router();
const orderController = new OrderController();

// All routes require authentication
router.use(authMiddleware);

// Order management
router.post('/', orderController.createOrder);
router.get('/', orderController.getOrders);
router.get('/:id', orderController.getOrder);
router.put('/:id', orderController.updateOrder);
router.delete('/:id', orderController.deleteOrder);

// Order workflow
router.post('/:id/acknowledge', orderController.acknowledgeOrder);
router.post('/:id/start-production', orderController.startProduction);
router.post('/:id/ship', orderController.shipOrder);
router.post('/:id/deliver', orderController.deliverOrder);
router.post('/:id/complete', orderController.completeOrder);

// Order tracking
router.get('/:id/tracking', orderController.getTracking);
router.post('/:id/tracking', orderController.addTrackingUpdate);

export default router;