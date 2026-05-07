import express from 'express';
import { protect } from '../middlewares/auth.js';
import { authorizeRoles } from '../middlewares/roles.js';
import { createPaymentIntent, createOrder, listOrderStatus } from '../controllers/orderController.js';

const router = express.Router();
router.use(protect, authorizeRoles('user'));
router.post('/payment-intent', createPaymentIntent);
router.post('/', createOrder);
router.get('/:id', listOrderStatus);

export default router;
