import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api.js';

const Register = () => {
  const [role, setRole] = useState('user');
  const [form, setForm] = useState({ name: '', email: '', password: '', restaurantName: '', contact: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await registerUser({ ...form, role });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto max-w-lg rounded-xl bg-white p-8 shadow-sm">
      <h1 className="mb-4 text-2xl font-semibold">Register</h1>
      {error && <div className="mb-4 rounded bg-red-100 px-4 py-3 text-red-700">{error}</div>}
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input className="mt-1 w-full rounded border px-3 py-2" name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input className="mt-1 w-full rounded border px-3 py-2" type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input className="mt-1 w-full rounded border px-3 py-2" type="password" name="password" value={form.password} onChange={handleChange} required />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Role</span>
          <select className="mt-1 w-full rounded border px-3 py-2" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="restaurant">Restaurant</option>
          </select>
        </label>
        {role === 'restaurant' && (
          <>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Restaurant Name</span>
              <input className="mt-1 w-full rounded border px-3 py-2" name="restaurantName" value={form.restaurantName} onChange={handleChange} required={role === 'restaurant'} />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Contact Phone</span>
              <input className="mt-1 w-full rounded border px-3 py-2" name="contact" value={form.contact} onChange={handleChange} required={role === 'restaurant'} />
            </label>
          </>
        )}
        <button className="w-full rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" type="submit">
          Register
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Already registered? <Link className="text-slate-900 underline" to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Register;
