import { Routes, Route } from 'react-router-dom';
import PlatformRoutes from './modules/platform/routes';
import AdminRoutes from './modules/admin/routes';

export default function App() {
  // Two surfaces, split by path for now. When app.* / admin.* subdomains are
  // introduced, swap this for hostname detection at the same boundary.
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="/*" element={<PlatformRoutes />} />
    </Routes>
  );
}
