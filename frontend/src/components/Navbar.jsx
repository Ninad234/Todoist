import { Link, useNavigate } from 'react-router-dom';
import { CheckSquare, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold">
          <CheckSquare size={22} />
          Todoist
        </Link>

        {user && (
          <div className="flex items-center gap-4">
            <span className="hidden text-sm sm:block">Hi, {user.name}</span>
            <Link to="/profile" className="flex items-center gap-1 text-sm hover:opacity-80">
              <User size={18} /> Profile
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 rounded bg-indigo-700 px-3 py-1.5 text-sm hover:bg-indigo-800"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
