import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#060b18]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-400/30">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5 text-cyan-400"
              aria-hidden="true"
            >
              <path
                d="M12 3L4.5 6.5v5.5c0 4.8 3.2 9.2 7.5 10.5 4.3-1.3 7.5-5.7 7.5-10.5V6.5L12 3z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.2l2 2 4-4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Cred<span className="text-cyan-400">Vault</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6 sm:gap-8" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1 py-1 ${
                isActive
                  ? 'text-cyan-300 underline decoration-cyan-400/70 decoration-2 underline-offset-8'
                  : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/admin/login"
            className={({ isActive }) =>
              `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1 py-1 ${
                isActive
                  ? 'text-cyan-300 underline decoration-cyan-400/70 decoration-2 underline-offset-8'
                  : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Admin
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
