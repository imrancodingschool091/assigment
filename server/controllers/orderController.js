import Stripe from 'stripe';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res) => {
  const { items } = req.body;
  if (!items || !items.length) {
    return res.status(400).json({ message: 'No items to checkout' });
  }

  const amount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: 'usd',
    metadata: { integration_check: 'accept_a_payment' },
  });

  res.json({ clientSecret: paymentIntent.client_secret, amount, paymentIntentId: paymentIntent.id });
};

export const createOrder = async (req, res) => {
  const { items, total, restaurantId, paymentIntentId } = req.body;
  if (!items || !items.length || !total || !restaurantId) {
    return res.status(400).json({ message: 'Missing order data' });
  }

  const restaurant = await User.findById(restaurantId);
  if (!restaurant || restaurant.role !== 'restaurant') {
    return res.status(404).json({ message: 'Restaurant not found' });
  }

  const savedOrder = await Order.create({
    user: req.user._id,
    restaurant: restaurantId,
    items: items.map((item) => ({ ...item })),
    total,
    paymentIntentId,
    paymentStatus: 'paid',
    status: 'pending',
  });

  res.status(201).json(savedOrder);
};

export const listOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('restaurant', 'restaurantName');
  if (!order || order.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order);
};
