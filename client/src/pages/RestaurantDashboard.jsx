import { useEffect, useState } from 'react';
import { createProduct, fetchRestaurantProducts, fetchRestaurantOrders } from '../api.js';

const RestaurantDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [productRes, orderRes] = await Promise.all([fetchRestaurantProducts(), fetchRestaurantOrders()]);
        setProducts(productRes.data);
        setOrders(orderRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    load();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await createProduct({ ...form, price: Number(form.price) });
      setProducts((prev) => [...prev, response.data]);
      setForm({ name: '', description: '', price: '', image: '' });
      setMessage('Product added successfully');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add product');
    }
  };

  if (!user?.isActive || user?.isBlocked) {
    return (
      <div className="rounded-xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Restaurant Dashboard</h2>
        <p className="mt-4 text-slate-600">Your restaurant account is pending approval or blocked. Admin must accept your restaurant before your listing appears.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Restaurant Dashboard</h2>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <input className="rounded border px-3 py-2" name="name" placeholder="Product name" value={form.name} onChange={handleChange} required />
          <input className="rounded border px-3 py-2" name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
          <input className="rounded border px-3 py-2 md:col-span-2" name="description" placeholder="Description" value={form.description} onChange={handleChange} />
          <input className="rounded border px-3 py-2 md:col-span-2" name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
          <button className="md:col-span-2 rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">Add product</button>
        </form>
        {message && <div className="mt-4 rounded bg-emerald-100 px-4 py-3 text-emerald-900">{message}</div>}
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold">Your Products</h3>
        {products.length === 0 ? (
          <p className="text-slate-600">No products added yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <div key={product._id} className="rounded border p-4">
                <div className="font-semibold">{product.name}</div>
                <div className="text-sm text-slate-600">${product.price.toFixed(2)}</div>
                <div className="text-sm text-slate-500">{product.description}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold">Orders</h3>
        {orders.length === 0 ? (
          <p className="text-slate-600">No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded border p-4">
                <div className="font-semibold">Order #{order._id.slice(-6)} - {order.status}</div>
                <div className="text-sm text-slate-600">Total: ${order.total.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default RestaurantDashboard;
