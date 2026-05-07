import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const listRestaurants = async (req, res) => {
  const restaurants = await Product.aggregate([
    { $match: { available: true } },
    { $lookup: { from: 'users', localField: 'restaurant', foreignField: '_id', as: 'restaurant' } },
    { $unwind: '$restaurant' },
    { $match: { 'restaurant.isActive': true, 'restaurant.isBlocked': false } },
    { $project: { name: 1, description: 1, price: 1, image: 1, restaurant: { name: '$restaurant.restaurantName', id: '$restaurant._id' } } }
  ]);
  res.json(restaurants);
};

export const listProducts = async (req, res) => {
  const products = await Product.find({ available: true }).populate('restaurant', 'restaurantName isActive isBlocked');
  const filtered = products.filter((product) => product.restaurant && product.restaurant.isActive && !product.restaurant.isBlocked);
  res.json(filtered);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('restaurant', 'restaurantName name');
  res.json(orders);
};
