import { useEffect, useMemo, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { createPaymentIntent, createOrder } from '../api.js';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  useEffect(() => {
    if (!cart.length) {
      setMessage('Your cart is empty.');
    }
  }, [cart]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements || !cart.length) return;
    if (new Set(cart.map((item) => item.restaurantId)).size > 1) {
      setMessage('Please checkout items from one restaurant at a time.');
      return;
    }

    setLoading(true);
    try {
      const response = await createPaymentIntent({ items: cart });
      const { clientSecret } = response.data;
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setMessage(result.error.message);
      } else if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
        const orderData = {
          items: cart.map((item) => ({ product: item.productId, quantity: item.quantity, price: item.price, name: item.name })),
          total,
          restaurantId: cart[0].restaurantId,
          paymentIntentId: result.paymentIntent.id,
        };
        await createOrder(orderData);
        localStorage.removeItem('cart');
        setCart([]);
        setMessage('Payment succeeded! Order created.');
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Payment failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow-sm">
      <h1 className="mb-4 text-2xl font-semibold">Checkout</h1>
      <div className="mb-4 text-slate-600">Total amount: ${total.toFixed(2)}</div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded border p-4">
          <CardElement className="p-3" options={{ style: { base: { fontSize: '16px', color: '#0f172a' } } }} />
        </div>
        {message && <div className="rounded bg-amber-100 px-4 py-3 text-amber-900">{message}</div>}
        <button
          disabled={!stripe || loading || !cart.length}
          className="w-full rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? 'Processing...' : 'Pay with Stripe'}
        </button>
      </form>
    </div>
  );
};

const Checkout = () => (
  <Elements stripe={stripePromise}>
    <CheckoutForm />
  </Elements>
);

export default Checkout;
