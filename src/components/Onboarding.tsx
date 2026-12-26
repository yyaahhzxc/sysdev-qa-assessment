import React, { useState } from 'react';
import { CandidateInfo } from '../types/assessment';
import { AlertCircle } from 'lucide-react';

interface OnboardingProps {
  onStart: (info: CandidateInfo) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onStart }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) {
      setError('Enter both your full name and AdDU email address to begin.');
      return;
    }
    if (!/^[^\s@]+@addu\.edu\.ph$/i.test(trimmedEmail)) {
      setError('Please enter a valid @addu.edu.ph email address.');
      return;
    }
    onStart({ fullName: trimmedName, email: trimmedEmail });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-zinc-950 px-4 py-10 font-sans text-slate-900 dark:text-slate-100">
      <div className="max-w-3xl w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-sm p-7 sm:p-9">
        <div className="flex flex-col items-center text-center pb-6 border-b border-slate-200 dark:border-zinc-800">
          <div className="w-16 h-16 mb-4 overflow-hidden rounded-xl border border-slate-200 dark:border-zinc-700 bg-sysdev-navy">
            <img
              src="./samahan-sysdev-logo.png"
              alt="SAMAHAN SysDEV Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white leading-snug">
            SAMAHAN Systems Development
            <span className="block text-xl font-semibold text-slate-700 dark:text-zinc-300 mt-0.5">
              QA Assessment
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
            Practical screening test for Quality Assurance applicants for the 2nd Semester of A.Y. 2026-2027.
          </p>
        </div>

        <div className="py-5 space-y-3 text-sm text-slate-700 dark:text-zinc-300">
          <h2 className="font-semibold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
            Instructions
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
            <li>Inspect three simulated pages: the Org Website, Merch Site, and GA Registration form.</li>
            <li>This assessment has two parts: finding bugs and errors on the pages, then logging them as issue tickets.</li>
            <li>Each page has 6 intentional bugs (18 total). You have 30 minutes.</li>
            <li>Right-click any broken element and choose <strong>Report Defect</strong> to log it.</li>
            <li>Check Desktop, Tablet, and Mobile viewports. Some issues only appear on smaller screens.</li>
            <li>Save screenshots of the bugs you find for Part 2 (Issue Ticket Drafting).</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-5 border-t border-slate-200 dark:border-zinc-800">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setError('');
              }}
              placeholder="Juan Dela Cruz"
              className="w-full px-3 py-2 bg-white dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-sysdev-navy/30 focus:border-sysdev-navy dark:focus:ring-sysdev-gold/30 dark:focus:border-sysdev-gold transition"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
            >
              AdDU Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="name@addu.edu.ph"
              className="w-full px-3 py-2 bg-white dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-sysdev-navy/30 focus:border-sysdev-navy dark:focus:ring-sysdev-gold/30 dark:focus:border-sysdev-gold transition"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 p-2.5 text-xs text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-5 rounded-lg font-semibold text-sm text-white bg-sysdev-navy hover:bg-sysdev-blue dark:bg-sysdev-gold dark:text-sysdev-dark dark:hover:bg-sysdev-goldHover transition cursor-pointer"
          >
            Start Assessment (30 min)
          </button>
        </form>
      </div>
    </div>
  );
};
