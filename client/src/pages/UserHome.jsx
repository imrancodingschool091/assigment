import { useEffect, useMemo, useState } from 'react';
import { fetchProducts, fetchUserOrders } from '../api.js';
import { useNavigate } from 'react-router-dom';

const UserHome = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [productRes, orderRes] = await Promise.all([fetchProducts(), fetchUserOrders()]);
        setProducts(productRes.data);
        setOrders(orderRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.productId === product._id);
      if (exists) {
        return prev.map((item) => item.productId === product._id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId: product._id, name: product.name, price: product.price, quantity: 1, restaurantId: product.restaurant._id }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Restaurant Menu</h2>
        {loading ? (
          <div>Loading products...</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <div key={product._id} className="rounded border p-4">
                <div className="text-lg font-semibold">{product.name}</div>
                <div className="text-sm text-slate-600">{product.description}</div>
                <div className="mt-2 text-slate-900">${product.price.toFixed(2)}</div>
                <button className="mt-4 rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
          <button
            disabled={!cart.length}
            className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            onClick={() => navigate('/checkout')}
          >
            Checkout
          </button>
        </div>
        {!cart.length ? (
          <p className="mt-3 text-slate-600">Add items to cart to begin checkout.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {cart.map((item) => (
              <div key={item.productId} className="flex items-center justify-between rounded border p-3">
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-slate-600">Qty: {item.quantity}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div>${(item.price * item.quantity).toFixed(2)}</div>
                  <button className="rounded border px-3 py-1 text-sm" onClick={() => removeFromCart(item.productId)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-between border-t pt-4">
              <span className="font-semibold">Total</span>
              <span className="font-semibold">${total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Your Orders</h2>
        {orders.length === 0 ? (
          <p className="text-slate-600">You have no orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded border p-4">
                <div className="font-semibold">Order #{order._id.slice(-6)} - {order.status}</div>
                <div className="text-sm text-slate-600">Restaurant: {order.restaurant?.restaurantName || 'Unknown'}</div>
                <div className="mt-2 text-sm">Total: ${order.total.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default UserHome;
