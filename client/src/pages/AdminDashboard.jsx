import { useEffect, useState } from 'react';
import { fetchAdminRestaurants, updateRestaurantStatus } from '../api.js';

const AdminDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchAdminRestaurants();
        setRestaurants(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const changeStatus = async (id, action) => {
    try {
      await updateRestaurantStatus(id, action);
      setRestaurants((prev) => prev.map((restaurant) => restaurant._id === id ? { ...restaurant, isActive: action === 'accept', isBlocked: action !== 'accept' } : restaurant));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Admin Dashboard</h2>
        {loading ? (
          <div>Loading restaurants...</div>
        ) : (
          <div className="space-y-4">
            {restaurants.map((restaurant) => (
              <div key={restaurant._id} className="rounded border p-4">
                <div className="font-semibold">{restaurant.restaurantName || restaurant.name}</div>
                <div className="text-sm text-slate-600">{restaurant.email}</div>
                <div className="mt-2 flex flex-wrap gap-2 text-sm">
                  <span className={`rounded-full px-2 py-1 ${restaurant.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {restaurant.isActive ? 'Approved' : restaurant.isBlocked ? 'Blocked/Rejected' : 'Pending'}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="rounded bg-emerald-900 px-4 py-2 text-white hover:bg-emerald-700" onClick={() => changeStatus(restaurant._id, 'accept')}>
                    Accept
                  </button>
                  <button className="rounded bg-rose-900 px-4 py-2 text-white hover:bg-rose-700" onClick={() => changeStatus(restaurant._id, 'reject')}>
                    Reject
                  </button>
                  <button className="rounded bg-orange-900 px-4 py-2 text-white hover:bg-orange-700" onClick={() => changeStatus(restaurant._id, 'block')}>
                    Block
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;
