import React from 'react';
import { CandidateInfo } from '../../types/assessment';
import { BUGS_DATA } from '../../data/bugsData';
import { ArrowRight, Clock, Bug } from 'lucide-react';

interface ResultsScreenProps {
  candidate: CandidateInfo;
  score: number;
  discoveredBugIds: number[];
  timeRemaining: number;
  onProceedToGithub: () => void;
}

const SITE_GROUPS = [
  { id: 'org', label: 'Tab 1: SysDEV Website', hint: 'Layout & responsive checks' },
  { id: 'merch', label: 'Tab 2: Merch Site', hint: 'Cart math & display checks' },
  { id: 'assembly', label: 'Tab 3: GA Registration', hint: 'Form validation & CSS checks' },
] as const;

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  candidate,
  score,
  discoveredBugIds,
  timeRemaining,
  onProceedToGithub,
}) => {
  const discoveredCount = discoveredBugIds.length;
  const basePoints = discoveredCount * 100;
  const timeBonus = timeRemaining > 0 && discoveredCount > 0 ? Math.floor(timeRemaining / 5) : 0;
  const perfectBonus = discoveredCount === BUGS_DATA.length ? 100 : 0;

  const totalSecondsUsed = Math.max(0, 1800 - timeRemaining);
  const minutesUsed = Math.floor(totalSecondsUsed / 60);
  const secondsUsed = totalSecondsUsed % 60;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 py-10 px-4 sm:px-6 font-sans text-slate-900 dark:text-zinc-100 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-sysdev-navy px-6 py-7 sm:px-8 text-center border-b border-slate-800">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Part 1 Complete
          </h1>
          <p className="text-sm text-slate-200 mt-1.5">
            Nice work finishing the bug hunt!
          </p>
          <div className="mt-4 pt-4 border-t border-white/15 inline-flex flex-col gap-1 text-left text-xs text-slate-200">
            <p>
              <span className="text-slate-400">Name:</span>{' '}
              <span className="font-semibold text-white">{candidate.fullName}</span>
            </p>
            <p>
              <span className="text-slate-400">Email:</span>{' '}
              <span className="font-mono text-white">{candidate.email}</span>
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex justify-center">
            <div className="bg-sysdev-navy/5 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-8 py-4 text-center min-w-[220px]">
              <span className="text-xs text-slate-500 dark:text-zinc-400 uppercase tracking-wider font-medium block">
                Total Score
              </span>
              <div className="text-4xl font-bold text-sysdev-navy dark:text-sysdev-gold font-mono mt-1">
                {score.toLocaleString()}
                <span className="text-sm text-slate-500 dark:text-zinc-400 font-normal ml-1.5">
                  pts
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-zinc-800 pb-2">
              Part 1: Bug Discovery Summary
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex items-center gap-3.5">
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 rounded-lg border border-emerald-200 dark:border-emerald-900">
                  <Bug className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 block">
                    Defects Found
                  </span>
                  <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                    {discoveredCount} / {BUGS_DATA.length}
                  </span>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono block">
                    +{basePoints} base pts
                    {perfectBonus > 0 ? ` · +${perfectBonus} bonus` : ''}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex items-center gap-3.5">
                <div className="p-2.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded-lg border border-slate-200 dark:border-zinc-700">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 block">
                    Time Used
                  </span>
                  <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                    {minutesUsed}m {secondsUsed}s
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-mono block">
                    +{timeBonus} speed pts
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                Breakdown by Site
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SITE_GROUPS.map((group) => {
                  const siteBugs = BUGS_DATA.filter((b) => b.siteId === group.id);
                  const found = siteBugs.filter((b) => discoveredBugIds.includes(b.id)).length;
                  const pct = siteBugs.length > 0 ? (found / siteBugs.length) * 100 : 0;
                  return (
                    <div
                      key={group.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
                        <span>{group.label}</span>
                        <span className="font-mono text-sysdev-navy dark:text-sysdev-gold">
                          {found}/{siteBugs.length}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sysdev-navy dark:bg-sysdev-gold transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-zinc-400 block">
                        {group.hint}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2.5">
            <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
              Part 2: Issue Ticket Drafting
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              <li>Pick 3 bugs you found in Part 1 and draft a bug report for each one.</li>
              <li>Use the provided template to list the page/section, reproduction steps, expected output, and actual output.</li>
              <li>Attach the screenshots you saved during Part 1 to support each ticket.</li>
              <li>When you're done, generate the final report and export it as a PDF to submit.</li>
            </ul>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onProceedToGithub}
              className="px-6 py-2.5 bg-sysdev-navy hover:bg-sysdev-blue text-white dark:bg-sysdev-gold dark:text-sysdev-dark dark:hover:bg-sysdev-goldHover rounded-lg font-semibold text-sm transition flex items-center gap-2 cursor-pointer"
            >
              <span>Proceed to Part 2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
