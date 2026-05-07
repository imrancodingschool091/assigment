import express from 'express';
import { protect } from '../middlewares/auth.js';
import { authorizeRoles } from '../middlewares/roles.js';
import { listRestaurants, updateRestaurantStatus, adminOrders } from '../controllers/adminController.js';

const router = express.Router();
router.use(protect, authorizeRoles('admin'));
router.get('/restaurants', listRestaurants);
router.patch('/restaurants/:id', updateRestaurantStatus);
router.get('/orders', adminOrders);

export default router;
