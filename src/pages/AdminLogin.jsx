import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';
import { isAdminAuthenticated, loginAdmin } from '../data/dummyData';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate('/admin/applications', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    const authenticated = loginAdmin(username, password);
    if (!authenticated) {
      setError('Invalid credentials. Please use the demo admin username and password.');
      return;
    }

    setError('');
    navigate('/admin/applications', { replace: true });
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="cv-glass-card w-full max-w-md rounded-2xl p-6 sm:p-8">
        <div className="mb-6 border-b border-slate-800/80 pb-5">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-white">
            Admin Login
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Sign in to review applications, issue certificates, and manage credential status.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {error && (
            <div
              className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-sm font-medium text-slate-200"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter admin username"
              className="cv-input w-full rounded-xl px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-medium text-slate-200"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter password"
                className="cv-input w-full rounded-xl py-2.5 pl-4 pr-11 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="cv-btn-primary inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-slate-950 cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
          <span className="text-slate-300 font-medium">Demo Credentials:</span>{' '}
          Username <span className="font-mono text-cyan-300">admin</span> · Password{' '}
          <span className="font-mono text-cyan-300">admin</span>
        </div>
      </div>
    </section>
  );
}
