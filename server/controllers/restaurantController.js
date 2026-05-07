import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const createProduct = async (req, res) => {
  const { name, description, price, image } = req.body;
  if (!req.user.isActive || req.user.isBlocked) {
    return res.status(403).json({ message: 'Restaurant not approved or blocked' });
  }

  const product = await Product.create({
    name,
    description,
    price,
    image,
    restaurant: req.user._id,
  });
  res.status(201).json(product);
};

export const listMyProducts = async (req, res) => {
  const products = await Product.find({ restaurant: req.user._id });
  res.json(products);
};

export const restaurantOrders = async (req, res) => {
  const orders = await Order.find({ restaurant: req.user._id }).populate('user', 'name email');
  res.json(orders);
};
