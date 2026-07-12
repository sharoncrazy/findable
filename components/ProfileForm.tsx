"use client";

import type { ProfileInput } from "@/lib/types";

interface ProfileFormProps {
  values: ProfileInput;
  errors: Partial<Record<keyof ProfileInput, string>>;
  onChange: (field: keyof ProfileInput, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function ProfileForm({
  values,
  errors,
  onChange,
  onSubmit,
}: ProfileFormProps) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-gradient-to-r from-teal-500/40 via-slate-700/30 to-teal-500/40 p-px shadow-2xl">
        <div className="rounded-2xl bg-slate-900 p-8">
          <h1 className="text-center text-2xl font-bold tracking-tight text-slate-100">
            Audit Your AI Footprint
          </h1>
          <p className="mt-2 text-center text-sm text-slate-400">
            See what answer engines say about you versus the verified truth.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="fullName"
                className="mb-1 block text-sm font-medium text-slate-300"
              >
                Full Name <span className="text-teal-400">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                value={values.fullName}
                onChange={(e) => onChange("fullName", e.target.value)}
                placeholder="e.g., Jaisurya"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-slate-100 outline-none transition-all duration-300 ease-out focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
              />
              {errors.fullName && (
                <p className="mt-1 animate-fade-in text-xs text-rose-400">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="role"
                className="mb-1 block text-sm font-medium text-slate-300"
              >
                Role / Professional Domain <span className="text-teal-400">*</span>
              </label>
              <input
                id="role"
                type="text"
                value={values.role}
                onChange={(e) => onChange("role", e.target.value)}
                placeholder="e.g., Full Stack AI Developer"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-slate-100 outline-none transition-all duration-300 ease-out focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
              />
              {errors.role && (
                <p className="mt-1 animate-fade-in text-xs text-rose-400">{errors.role}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="url"
                className="mb-1 block text-sm font-medium text-slate-300"
              >
                LinkedIn or Website URL{" "}
                <span className="text-slate-500">(optional)</span>
              </label>
              <input
                id="url"
                type="url"
                value={values.url}
                onChange={(e) => onChange("url", e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-slate-100 outline-none transition-all duration-300 ease-out focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 py-3 text-base font-semibold text-slate-950 transition-all duration-300 ease-out hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] active:scale-[0.99]"
            >
              Analyze My AI Footprint
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
