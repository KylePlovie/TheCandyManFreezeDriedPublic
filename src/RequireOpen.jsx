import { Navigate, useLocation } from 'react-router-dom';
import { useShop } from './ShopProvider';

export default function RequireOpen({ children }) {
  const { isOpen, loading } = useShop();
  const loc = useLocation();
  if (loading) return null;
  if (!isOpen) return <Navigate to="/closed" state={{ from: loc }} replace />;
  return children;
}