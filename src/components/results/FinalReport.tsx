import React from 'react';
import { CandidateInfo, GitHubIssueDraft } from '../../types/assessment';
import { BUGS_DATA } from '../../data/bugsData';
import { MarkdownContent } from '../../utils/markdown';
import { Printer, RefreshCw, Trophy, Clock, Bug } from 'lucide-react';

interface FinalReportProps {
  candidate: CandidateInfo;
  score: number;
  discoveredBugIds: number[];
  timeRemaining: number;
  submittedIssues: GitHubIssueDraft[];
  onRestart: () => void;
}

const SITE_SECTIONS = [
  { id: 'org', label: 'Tab 1: SysDEV Website' },
  { id: 'merch', label: 'Tab 2: Merch Site' },
  { id: 'assembly', label: 'Tab 3: GA Registration' },
] as const;

export const FinalReport: React.FC<FinalReportProps> = ({
  candidate,
  score,
  discoveredBugIds,
  timeRemaining,
  submittedIssues,
  onRestart,
}) => {
  const discoveredCount = discoveredBugIds.length;
  const totalSecondsUsed = Math.max(0, 900 - timeRemaining);
  const minutesSpent = Math.floor(totalSecondsUsed / 60);
  const secondsSpent = totalSecondsUsed % 60;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 font-sans text-slate-900 dark:text-zinc-100 py-10 px-4 sm:px-8 print:bg-white print:py-0 print:px-0 print:text-black">
      <div className="max-w-4xl mx-auto space-y-6 print:space-y-4">
        {/* Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 print:hidden">
          <span className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
            Assessment Summary · {minutesSpent}m {secondsSpent}s elapsed
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="py-2 px-4 rounded-lg bg-sysdev-navy hover:bg-sysdev-blue text-white font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Export PDF</span>
            </button>
            <button
              onClick={onRestart}
              className="py-2 px-4 rounded-lg bg-white dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-700 font-medium text-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restart</span>
            </button>
          </div>
        </div>

        {/* Report Header */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-7 sm:p-8 text-center print:border-slate-300 print:shadow-none">
          <div className="w-16 h-16 mx-auto mb-3 overflow-hidden rounded-xl border border-slate-200 dark:border-zinc-700 bg-sysdev-navy">
            <img
              src="./samahan-sysdev-logo.png"
              alt="SysDEV"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-zinc-400 uppercase">
            SAMAHAN Systems Development · Ateneo de Davao University
          </p>
          <h1 className="text-2xl font-bold text-slate-950 dark:text-white mt-2 tracking-tight">
            QA Tester Assessment Summary
          </h1>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto border-t border-slate-200 dark:border-zinc-800 pt-5 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Candidate
              </span>
              <span className="font-semibold text-slate-900 dark:text-white text-sm">
                {candidate.fullName}
              </span>
            </div>
            <div className="sm:text-right">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Email
              </span>
              <span className="font-mono text-slate-700 dark:text-zinc-300">{candidate.email}</span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 print:grid-cols-3 print:gap-2">
          <div className="bg-sysdev-navy text-white rounded-xl p-5 border-b-4 border-sysdev-gold flex items-center justify-between print:bg-white print:text-black print:border print:border-slate-300">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-wider opacity-80">
                Total Score
              </span>
              <div className="text-3xl font-bold font-mono mt-1">
                {score.toLocaleString()} <span className="text-sm font-normal opacity-80">pts</span>
              </div>
            </div>
            <Trophy className="w-8 h-8 text-sysdev-gold opacity-80 print:text-slate-700" />
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Defects Found
              </span>
              <div className="text-2xl font-mono font-bold mt-1 text-slate-900 dark:text-white">
                {discoveredCount}{' '}
                <span className="text-sm text-emerald-600 dark:text-emerald-400">
                  / {BUGS_DATA.length}
                </span>
              </div>
            </div>
            <Bug className="w-7 h-7 text-slate-300 dark:text-zinc-700" />
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Time Used
              </span>
              <div className="text-2xl font-mono font-bold mt-1 text-slate-900 dark:text-white">
                {minutesSpent}m {secondsSpent}s
              </div>
            </div>
            <Clock className="w-7 h-7 text-slate-300 dark:text-zinc-700" />
          </div>
        </div>

        {/* Discovered Bugs Breakdown */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 print:break-inside-avoid">
          <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-zinc-800 pb-2">
            Part 1 Breakdown by Site
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:grid-cols-3">
            {SITE_SECTIONS.map((site) => {
              const siteBugs = BUGS_DATA.filter((b) => b.siteId === site.id);
              const found = siteBugs.filter((b) => discoveredBugIds.includes(b.id));
              return (
                <div
                  key={site.id}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>{site.label}</span>
                    <span className="font-mono text-sysdev-navy dark:text-sysdev-gold">
                      {found.length}/{siteBugs.length}
                    </span>
                  </div>
                  {found.length === 0 ? (
                    <p className="text-[11px] text-slate-400">No bugs logged.</p>
                  ) : (
                    <ul className="space-y-1 text-[11px] text-slate-700 dark:text-zinc-300">
                      {found.map((bug) => (
                        <li key={bug.id} className="flex items-start gap-1.5">
                          <span className="font-mono text-slate-400 shrink-0">#{bug.id}</span>
                          <span>{bug.title}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Submitted Tickets */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-zinc-800 pb-2">
            Part 2 Submitted Tickets ({submittedIssues.length})
          </h2>

          {submittedIssues.length === 0 ? (
            <p className="text-xs text-slate-500">No tickets were submitted.</p>
          ) : (
            <div className="space-y-4">
              {submittedIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="p-4 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-3 print:break-inside-avoid"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {issue.title}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 shrink-0">
                      {issue.label}
                    </span>
                  </div>

                  <MarkdownContent content={issue.markdownContent} tone="adaptive" />

                  {issue.attachmentDataUrl && (
                    <div className="pt-3 border-t border-slate-200 dark:border-zinc-800">
                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                        Attached Screenshot
                      </span>
                      <img
                        src={issue.attachmentDataUrl}
                        alt="Attached Screenshot"
                        className="max-h-64 object-contain rounded-lg border border-slate-200 dark:border-zinc-700"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
