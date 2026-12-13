import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Copy } from 'lucide-react';
import {
  INDIAN_STATES,
  INDIAN_UNION_TERRITORIES,
  createApplication,
  formatDisplayDate,
} from '../data/dummyData';

const INITIAL_FORM = {
  name: '',
  phone: '',
  gender: '',
  city: '',
  state: '',
};

export default function RequestCertificate() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedApp, setSubmittedApp] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Full name is required.';
    }

    const cleanedPhone = formData.phone.trim();
    if (!cleanedPhone) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Phone number must contain exactly 10 digits.';
    }

    if (!formData.gender) {
      nextErrors.gender = 'Please select a gender.';
    }

    if (!formData.city.trim()) {
      nextErrors.city = 'City is required.';
    }

    if (!formData.state) {
      nextErrors.state = 'Please select a state or union territory.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const created = createApplication(formData);
    setSubmittedApp(created);
    setFormData(INITIAL_FORM);
    setErrors({});
    setCopied(false);
  };

  const handleCopyId = async () => {
    if (!submittedApp) return;
    try {
      await navigator.clipboard.writeText(submittedApp.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="cv-glass-card w-full max-w-xl rounded-2xl p-6 sm:p-8">
        <div className="mb-6 border-b border-slate-800/80 pb-5">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Request Certificate
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Provide your details below to apply for an official CredVault certificate.
          </p>
        </div>

        {submittedApp ? (
          <div className="space-y-6">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Application submitted successfully!
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    Save your Application ID to check review progress at any time.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 rounded-lg border border-cyan-500/25 bg-[#071022]/85 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="block text-xs text-slate-400">Application ID</span>
                  <span className="mt-0.5 block font-mono text-2xl font-semibold tracking-wider text-cyan-300 tabular-nums">
                    {submittedApp.id}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="cv-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      <span>Copy ID</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                <span>Applicant: {submittedApp.name}</span>
                <span aria-hidden="true">·</span>
                <span>Status: {submittedApp.status}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  Submitted: {formatDisplayDate(submittedApp.submittedOn)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/track?id=${encodeURIComponent(submittedApp.id)}`}
                className="cv-btn-primary inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap"
              >
                <span>Track Application</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setSubmittedApp(null)}
                className="cv-btn-secondary inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap cursor-pointer"
              >
                New Application
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="applicant-name"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Name <span className="text-cyan-400">*</span>
              </label>
              <input
                id="applicant-name"
                type="text"
                value={formData.name}
                onChange={handleChange('name')}
                placeholder="Enter your full name"
                className="cv-input w-full rounded-xl px-4 py-2.5 text-sm"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="applicant-phone"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Phone <span className="text-cyan-400">*</span>
              </label>
              <input
                id="applicant-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={formData.phone}
                onChange={handleChange('phone')}
                placeholder="10-digit mobile number"
                className="cv-input w-full rounded-xl px-4 py-2.5 text-sm font-mono tabular-nums"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-200">
                Gender <span className="text-cyan-400">*</span>
              </span>
              <div className="grid grid-cols-3 gap-3">
                {['Male', 'Female', 'Other'].map((option) => {
                  const selected = formData.gender === option;
                  return (
                    <label
                      key={option}
                      className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                        selected
                          ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200'
                          : 'border-slate-700/70 bg-[#080f1f]/70 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <input
                        type="radio"
                        name="gender"
                        value={option}
                        checked={selected}
                        onChange={handleChange('gender')}
                        className="sr-only"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
              {errors.gender && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.gender}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="applicant-city"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  City <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="applicant-city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange('city')}
                  placeholder="Enter your city"
                  className="cv-input w-full rounded-xl px-4 py-2.5 text-sm"
                  aria-invalid={Boolean(errors.city)}
                />
                {errors.city && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="applicant-state"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  State / UT <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="applicant-state"
                  value={formData.state}
                  onChange={handleChange('state')}
                  className="cv-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  aria-invalid={Boolean(errors.state)}
                >
                  <option value="" className="bg-[#0a1328] text-slate-400">
                    Select State or UT
                  </option>
                  <optgroup label="States (28)" className="bg-[#0a1328] text-cyan-300">
                    {INDIAN_STATES.map((stateName) => (
                      <option
                        key={stateName}
                        value={stateName}
                        className="bg-[#0a1328] text-slate-100"
                      >
                        {stateName}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup
                    label="Union Territories (8)"
                    className="bg-[#0a1328] text-cyan-300"
                  >
                    {INDIAN_UNION_TERRITORIES.map((utName) => (
                      <option
                        key={utName}
                        value={utName}
                        className="bg-[#0a1328] text-slate-100"
                      >
                        {utName}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {errors.state && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.state}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="cv-btn-primary mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-slate-950 cursor-pointer"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
