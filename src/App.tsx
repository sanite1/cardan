import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import PlatformRoutes from './modules/platform/routes';
import AdminRoutes from './modules/admin/routes';
import { isAdminHost } from './modules/admin/host';

// On the admin subdomain (admin.*) the whole site IS the admin. We keep the
// admin under the /admin path internally so its existing routes and links work
// unchanged, and redirect the root there.
function AdminHost() {
  const { pathname } = useLocation();
  if (!pathname.startsWith('/admin')) {
    return (
      <Navigate to={`/admin${pathname === '/' ? '' : pathname}`} replace />
    );
  }
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}

export default function App() {
  if (isAdminHost) return <AdminHost />;

  // Main domain: public site at /, admin at /admin.
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="/*" element={<PlatformRoutes />} />
    </Routes>
  );
}
