import express from 'express';
import { protect } from '../middlewares/auth.js';
import { authorizeRoles } from '../middlewares/roles.js';
import { listRestaurants, listProducts, getMyOrders } from '../controllers/userController.js';

const router = express.Router();
router.use(protect, authorizeRoles('user', 'admin', 'restaurant'));
router.get('/restaurants', listRestaurants);
router.get('/products', listProducts);
router.get('/orders', getMyOrders);

export default router;
