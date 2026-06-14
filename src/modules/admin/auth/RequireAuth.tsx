import { Navigate, useLocation } from 'react-router-dom';
import type { ReactElement } from 'react';
import { useAuth } from './AuthContext';

/** Redirects to the login screen when there is no session. */
export default function RequireAuth({ children }: { children: ReactElement }) {
  const { authed } = useAuth();
  const location = useLocation();
  if (!authed) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }
  return children;
}
