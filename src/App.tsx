import PlatformRoutes from './modules/platform/routes';

export default function App() {
  // Single public surface (platform). Subdomain detection can be added here
  // later when app.* / admin.* surfaces are introduced.
  return <PlatformRoutes />;
}
