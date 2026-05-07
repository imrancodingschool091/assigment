import User from '../models/User.js';
import Order from '../models/Order.js';

export const listRestaurants = async (req, res) => {
  const restaurants = await User.find({ role: 'restaurant' }).select('-password');
  res.json(restaurants);
};

export const updateRestaurantStatus = async (req, res) => {
  const { id } = req.params;
  const { action } = req.body;
  const restaurant = await User.findById(id);
  if (!restaurant || restaurant.role !== 'restaurant') {
    return res.status(404).json({ message: 'Restaurant not found' });
  }

  if (action === 'accept') {
    restaurant.isActive = true;
    restaurant.isBlocked = false;
  } else if (action === 'reject' || action === 'block') {
    restaurant.isActive = false;
    restaurant.isBlocked = true;
  } else {
    return res.status(400).json({ message: 'Invalid action' });
  }

  await restaurant.save();
  res.json({ message: 'Restaurant status updated', restaurant });
};

export const adminOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('restaurant', 'restaurantName name');
  res.json(orders);
};
