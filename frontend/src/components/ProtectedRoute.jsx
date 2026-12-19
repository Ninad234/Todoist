import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Renders child routes only when logged in; otherwise redirects to /login
const ProtectedRoute = () => {
  const { token } = useAuth();
  const effectiveToken = token || localStorage.getItem('token');
  return effectiveToken ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
