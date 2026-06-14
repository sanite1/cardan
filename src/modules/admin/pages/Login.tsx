import { useState, type FormEvent } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Lock, Loader2 } from 'lucide-react';
import { useAuth, DEMO_CREDENTIALS } from '../auth/AuthContext';
import { Button } from '@/components/ui/button';
import { company } from '@/data/content';

export default function Login() {
  const { authed, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const from = (location.state as { from?: { pathname: string } } | null)?.from
    ?.pathname;

  if (authed) return <Navigate to={from ?? '/admin'} replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const ok = await login(user, pass);
    setBusy(false);
    if (ok) navigate(from ?? '/admin', { replace: true });
    else setError('Incorrect username or password.');
  }

  const input =
    'w-full border border-steel-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-electric-500 focus:ring-2 focus:ring-electric-500/25';

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 p-4">
      <div className="bg-grid absolute inset-0 opacity-20" />
      <div className="relative w-full max-w-sm border border-steel-200 bg-white p-8 shadow-2xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="mb-3 flex size-12 items-center justify-center bg-electric-500 text-white">
            <Lock className="size-5" />
          </span>
          <h1 className="text-xl font-bold text-navy-900">
            {company.abbr} Admin
          </h1>
          <p className="mt-1 text-sm text-steel-500">
            Sign in to manage your website content
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy-800">
              Username
            </label>
            <input
              value={user}
              onChange={(e) => setUser(e.target.value)}
              autoComplete="username"
              required
              className={input}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy-800">
              Password
            </label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoComplete="current-password"
              required
              className={input}
            />
          </div>

          {error && (
            <p className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="accent"
            size="lg"
            disabled={busy}
            className="w-full justify-center"
          >
            {busy && <Loader2 className="size-4 animate-spin" />}
            {busy ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        <p className="mt-5 border-t border-steel-200 pt-4 text-center text-xs text-steel-500">
          Demo login — username{' '}
          <span className="font-semibold text-navy-700">
            {DEMO_CREDENTIALS.user}
          </span>
          , password{' '}
          <span className="font-semibold text-navy-700">
            {DEMO_CREDENTIALS.pass}
          </span>
        </p>
      </div>
    </div>
  );
}
