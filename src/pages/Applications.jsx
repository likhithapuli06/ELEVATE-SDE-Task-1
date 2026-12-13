import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, LogOut, Search, XCircle } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import {
  getApplications,
  issueCertificateForApplication,
  logoutAdmin,
  rejectApplication,
} from '../data/dummyData';

const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

export default function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState(() => getApplications());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [notification, setNotification] = useState(null);

  const counts = useMemo(() => {
    return applications.reduce(
      (acc, app) => {
        acc.total += 1;
        if (app.status === 'Pending') acc.pending += 1;
        if (app.status === 'Approved') acc.approved += 1;
        if (app.status === 'Rejected') acc.rejected += 1;
        return acc;
      },
      { total: 0, pending: 0, approved: 0, rejected: 0 }
    );
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      const matchesQuery =
        !q ||
        app.id.toLowerCase().includes(q) ||
        app.name.toLowerCase().includes(q) ||
        app.city.toLowerCase().includes(q) ||
        app.state.toLowerCase().includes(q) ||
        app.phone.includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [applications, searchQuery, statusFilter]);

  const showNotice = (type, message) => {
    setNotification({ type, message });
  };

  const handleIssue = (applicationId) => {
    const result = issueCertificateForApplication(applicationId);
    if (!result.success) {
      showNotice('error', result.error);
      return;
    }
    setApplications(result.applications);
    showNotice(
      'success',
      `Certificate ${result.certificate.id} issued for ${applicationId}.`
    );
  };

  const handleReject = (applicationId) => {
    const result = rejectApplication(applicationId);
    if (!result.success) {
      showNotice('error', result.error);
      return;
    }
    setApplications(result.applications);
    showNotice('warning', `Application ${applicationId} has been rejected.`);
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return (
    <section className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Dashboard Header */}
        <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Review incoming certificate applications and issue verified credentials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl border border-slate-800 bg-[#081022] p-1">
              <Link
                to="/admin/applications"
                className="rounded-lg bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-300 border border-cyan-500/30 whitespace-nowrap shrink-0"
              >
                Applications
              </Link>
              <Link
                to="/admin/certificates"
                className="rounded-lg px-4 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Certificates
              </Link>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="cv-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics Strip */}
        <div className="cv-glass-card grid grid-cols-2 divide-y divide-slate-800/80 rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:p-5">
            <p className="text-xs text-slate-400">Total Applications</p>
            <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
              {counts.total}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs text-slate-400">Pending Review</p>
            <p className="mt-1 font-display text-2xl font-bold text-amber-300 tabular-nums">
              {counts.pending}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs text-slate-400">Approved</p>
            <p className="mt-1 font-display text-2xl font-bold text-emerald-300 tabular-nums">
              {counts.approved}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs text-slate-400">Rejected</p>
            <p className="mt-1 font-display text-2xl font-bold text-rose-300 tabular-nums">
              {counts.rejected}
            </p>
          </div>
        </div>

        {/* Notification Banner */}
        {notification && (
          <div
            role="status"
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
              notification.type === 'success'
                ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-200'
                : notification.type === 'warning'
                  ? 'border-amber-500/35 bg-amber-500/12 text-amber-200'
                  : 'border-rose-500/35 bg-rose-500/12 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {notification.type === 'success' ? (
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" aria-hidden="true" />
              ) : (
                <XCircle className="h-4.5 w-4.5 shrink-0 text-amber-400" aria-hidden="true" />
              )}
              <span>{notification.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotification(null)}
              className="text-xs text-slate-300 hover:text-white underline underline-offset-2 shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Table Toolbar & Data Grid */}
        <div className="cv-glass-card rounded-2xl overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-slate-800/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Applications
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ID, name, city..."
                  aria-label="Search applications"
                  className="cv-input w-full rounded-xl py-2 pl-9 pr-3.5 text-xs sm:w-56"
                />
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-[#081022] p-1 overflow-x-auto">
                {STATUS_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setStatusFilter(filter)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === filter
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800/80 bg-[#081022]/60 text-xs font-medium text-slate-400">
                  <th className="px-6 py-3.5">Application ID</th>
                  <th className="px-4 py-3.5">Name</th>
                  <th className="px-4 py-3.5">Phone</th>
                  <th className="px-4 py-3.5">Gender</th>
                  <th className="px-4 py-3.5">City</th>
                  <th className="px-4 py-3.5">State</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-sm text-slate-400">
                      No applications match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((app) => (
                    <tr
                      key={app.id}
                      className="transition-colors hover:bg-cyan-500/[0.04]"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-cyan-300 tabular-nums whitespace-nowrap">
                        {app.id}
                      </td>
                      <td className="px-4 py-4 font-medium text-white whitespace-nowrap">
                        {app.name}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap">
                        {app.phone}
                      </td>
                      <td className="px-4 py-4 text-slate-300 whitespace-nowrap">
                        {app.gender}
                      </td>
                      <td className="px-4 py-4 text-slate-300 whitespace-nowrap">
                        {app.city}
                      </td>
                      <td className="px-4 py-4 text-slate-300 whitespace-nowrap">
                        {app.state}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        {app.status === 'Pending' ? (
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleIssue(app.id)}
                              className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 whitespace-nowrap cursor-pointer"
                            >
                              Issue
                            </button>
                            <button
                              type="button"
                              onClick={() => handleReject(app.id)}
                              className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/25 whitespace-nowrap cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        ) : app.status === 'Approved' && app.certificateId ? (
                          <span className="font-mono text-xs text-slate-400 tabular-nums">
                            {app.certificateId}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
