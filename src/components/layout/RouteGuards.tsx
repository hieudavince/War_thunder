import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/store/authStore';
import { Loading } from '@/components/ui/Loading';

/** UI-level gate only. Real authorisation is enforced by Firestore rules and Cloud Functions. */
export function RequireAuth() {
  const status = useAuthStore((s) => s.status);
  const location = useLocation();
  if (status === 'initializing') return <Loading label="Checking credentials" />;
  if (status === 'anonymous') return <Navigate to={ROUTES.auth} replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

export function RequireAdmin() {
  const account = useAuthStore((s) => s.account);
  if (!account?.roles.includes('admin')) return <Navigate to={ROUTES.menu} replace />;
  return <Outlet />;
}
