import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, Search } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { formatDisplayDate, getApplicationById } from '../data/dummyData';

export default function TrackApplication() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('id') || '';

  const [applicationId, setApplicationId] = useState(initialQuery);
  const [result, setResult] = useState(() =>
    initialQuery ? getApplicationById(initialQuery) : null
  );
  const [hasSearched, setHasSearched] = useState(Boolean(initialQuery));
  const [inputError, setInputError] = useState('');

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setApplicationId(paramId);
      setResult(getApplicationById(paramId));
      setHasSearched(true);
      setInputError('');
    }
  }, [searchParams]);

  const handleTrack = (event) => {
    event.preventDefault();
    const trimmed = applicationId.trim();
    if (!trimmed) {
      setInputError('Please enter an Application ID.');
      setHasSearched(false);
      setResult(null);
      return;
    }

    setInputError('');
    const found = getApplicationById(trimmed);
    setResult(found);
    setHasSearched(true);
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="cv-glass-card w-full max-w-xl rounded-2xl p-6 sm:p-8">
        <div className="mb-6 border-b border-slate-800/80 pb-5">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Track Application
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Enter your Application ID (for example, APP-0101) to view its current status.
          </p>
        </div>

        <form onSubmit={handleTrack} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="track-app-id"
              className="mb-1.5 block text-sm font-medium text-slate-200"
            >
              Application ID
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="track-app-id"
                type="text"
                value={applicationId}
                onChange={(e) => {
                  setApplicationId(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder="e.g. APP-0001"
                className="cv-input flex-1 rounded-xl px-4 py-2.5 text-sm font-mono uppercase tracking-wide"
              />
              <button
                type="submit"
                className="cv-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Track</span>
              </button>
            </div>
            {inputError && (
              <p className="mt-1.5 text-xs text-rose-400" role="alert">
                {inputError}
              </p>
            )}
          </div>
        </form>

        {hasSearched && result && (
          <div className="mt-7 rounded-xl border border-cyan-500/20 bg-[#081124]/80 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <span className="block text-xs text-slate-400">Application ID</span>
                <span className="mt-0.5 block font-mono text-lg font-semibold text-cyan-300 tabular-nums">
                  {result.id}
                </span>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-400">Name</dt>
                <dd className="mt-1 font-medium text-white">{result.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Submission Date</dt>
                <dd className="mt-1 font-medium text-slate-200 tabular-nums">
                  {formatDisplayDate(result.submittedOn)}
                </dd>
              </div>
              {result.status === 'Approved' && result.certificateId && (
                <div className="sm:col-span-2 pt-2 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <dt className="text-xs text-slate-400">Issued Certificate ID</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-emerald-300 tabular-nums">
                      {result.certificateId}
                    </dd>
                  </div>
                  <Link
                    to={`/verify?id=${encodeURIComponent(result.certificateId)}`}
                    className="text-xs font-medium text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
                  >
                    Verify Certificate
                  </Link>
                </div>
              )}
            </dl>
          </div>
        )}

        {hasSearched && !result && (
          <div
            className="mt-7 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
            role="status"
          >
            <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" aria-hidden="true" />
            <p>Application not found. Please check your Application ID.</p>
          </div>
        )}
      </div>
    </section>
  );
}
