import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <Link to="/dashboard" className="text-xl font-semibold text-slate-900">
          FoodOrder
        </Link>
        <div className="flex items-center gap-4">
          {token ? (
            <>
              <span className="text-sm text-slate-600">{user?.name} ({user?.role})</span>
              <button className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="rounded border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50" to="/login">
                Login
              </Link>
              <Link className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavBar;
