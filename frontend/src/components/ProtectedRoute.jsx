import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute
 *
 * Props:
 *  - children     : page to render if access is granted
 *  - adminOnly    : if true, only 'admin' role may access
 *
 * Behaviour:
 *  - Not logged in  →  redirect to /login  (remembers where you were going)
 *  - Wrong role     →  redirect to /unauthorized
 *  - Access granted →  render children
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { token, isAdmin } = useAuth();
  const location = useLocation();

  if (!token) {
    // Preserve the attempted URL so we can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
