import express from 'express';
import { protect } from '../middlewares/auth.js';
import { authorizeRoles } from '../middlewares/roles.js';
import { createProduct, listMyProducts, restaurantOrders } from '../controllers/restaurantController.js';

const router = express.Router();
router.use(protect, authorizeRoles('restaurant'));
router.post('/products', createProduct);
router.get('/products', listMyProducts);
router.get('/orders', restaurantOrders);

export default router;
