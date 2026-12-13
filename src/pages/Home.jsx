import { Link } from 'react-router-dom';
import { FilePlus2, Search, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <p className="text-sm font-medium tracking-wide text-cyan-300/90">
          Certificate Issuing &amp; Verification Platform
        </p>

        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
            CredVault
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          The definitive platform for secure certificate issuance and verification.
        </p>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <Link
            to="/request"
            className="cv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <FilePlus2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            <span>Request Certificate</span>
          </Link>

          <Link
            to="/track"
            className="cv-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Search className="h-4.5 w-4.5 text-cyan-400 shrink-0" aria-hidden="true" />
            <span>Track Application</span>
          </Link>

          <Link
            to="/verify"
            className="cv-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ShieldCheck className="h-4.5 w-4.5 text-cyan-400 shrink-0" aria-hidden="true" />
            <span>Verify Certificate</span>
          </Link>
        </div>

        <div className="cv-glass-card mx-auto mt-14 grid max-w-3xl grid-cols-1 divide-y divide-slate-800/80 rounded-2xl text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-6">
            <p className="text-xs font-medium text-cyan-400">01. Apply</p>
            <h2 className="mt-1.5 font-display text-base font-semibold text-white">
              Submit Request
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Complete the application form to receive a unique tracking ID immediately.
            </p>
          </div>

          <div className="p-6">
            <p className="text-xs font-medium text-cyan-400">02. Review</p>
            <h2 className="mt-1.5 font-display text-base font-semibold text-white">
              Track Status
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Monitor application progress across Pending, Approved, or Rejected states.
            </p>
          </div>

          <div className="p-6">
            <p className="text-xs font-medium text-cyan-400">03. Trust</p>
            <h2 className="mt-1.5 font-display text-base font-semibold text-white">
              Instant Verification
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Confirm certificate authenticity and check whether a credential remains Valid or Revoked.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
