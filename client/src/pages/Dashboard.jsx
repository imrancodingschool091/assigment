import { useEffect, useState } from 'react';
import AdminDashboard from './AdminDashboard.jsx';
import RestaurantDashboard from './RestaurantDashboard.jsx';
import UserHome from './UserHome.jsx';

const Dashboard = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('user') || 'null');
    setUser(stored);
  }, []);

  if (!user) {
    return <div className="rounded-xl bg-white p-8 shadow-sm">Loading...</div>;
  }

  if (user.role === 'admin') {
    return <AdminDashboard />;
  }

  if (user.role === 'restaurant') {
    return <RestaurantDashboard />;
  }

  return <UserHome />;
};

export default Dashboard;
