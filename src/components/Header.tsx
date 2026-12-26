import React from 'react';
import { CandidateInfo, ViewportMode, BugSiteId } from '../types/assessment';
import { BUGS_DATA } from '../data/bugsData';
import { Clock, CheckCircle2, Monitor, Tablet, Smartphone, Lock } from 'lucide-react';

interface HeaderProps {
  candidate: CandidateInfo;
  timeRemaining: number;
  discoveredBugIds: number[];
  currentSite: BugSiteId;
  onSelectSite: (site: BugSiteId) => void;
  viewportMode: ViewportMode;
  onSelectViewport: (mode: ViewportMode) => void;
  onFinish: () => void;
  isTimeUp?: boolean;
}

const SITES: { id: BugSiteId; label: string }[] = [
  { id: 'org', label: 'Tab 1: SysDEV Website' },
  { id: 'merch', label: 'Tab 2: Merch Site' },
  { id: 'assembly', label: 'Tab 3: GA Registration' },
];

export const Header: React.FC<HeaderProps> = ({
  candidate,
  timeRemaining,
  discoveredBugIds,
  currentSite,
  onSelectSite,
  viewportMode,
  onSelectViewport,
  onFinish,
  isTimeUp = false,
}) => {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const countForSite = (siteId: BugSiteId) =>
    BUGS_DATA.filter((b) => b.siteId === siteId && discoveredBugIds.includes(b.id)).length;

  const discoveredCount = discoveredBugIds.length;
  const currentSiteFound = countForSite(currentSite);
  const allBugsFound = discoveredCount >= BUGS_DATA.length;

  return (
    <header className="bg-white dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 relative z-30 font-sans select-none shrink-0">
      <div className="bg-sysdev-navy text-slate-200 px-4 py-1.5 text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <span>
          Find 6 bugs on each tab across Desktop, Tablet, and Mobile. Right-click a defect to report it and keep screenshots for Part 2.
        </span>
        <span className="text-sysdev-gold font-medium whitespace-nowrap">Part 1 of 2</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 py-2.5">
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-sysdev-navy shrink-0 border border-slate-200 dark:border-zinc-800">
            <img
              src="./samahan-sysdev-logo.png"
              alt="SysDEV"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-xs tracking-wide text-slate-900 dark:text-zinc-100 uppercase block">
              SysDEV QA Assessment
            </span>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate max-w-[220px] sm:max-w-xs">
              {candidate.fullName} · {candidate.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono w-full sm:w-auto justify-between sm:justify-end">
          <div
            className={`px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 transition-colors ${
              timeRemaining < 180 || isTimeUp
                ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-400'
                : 'bg-slate-50 border-slate-200 text-slate-700 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTime(timeRemaining)}</span>
          </div>

          <div
            className={`px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 transition-colors ${
              allBugsFound
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-400'
                : 'bg-slate-50 border-slate-200 text-slate-700 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {discoveredCount} / {BUGS_DATA.length}
            </span>
          </div>

          <button
            onClick={onFinish}
            className="px-3.5 py-1.5 bg-sysdev-navy hover:bg-sysdev-blue text-white dark:bg-sysdev-gold dark:text-sysdev-dark dark:hover:bg-sysdev-goldHover rounded-lg font-sans font-semibold text-xs transition cursor-pointer"
          >
            {isTimeUp ? 'Proceed to Summary' : 'Finish Part 1'}
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 py-2 sm:py-0 sm:h-11">
          <nav className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
            {SITES.map((site) => {
              const found = countForSite(site.id);
              const isCompleted = found >= 6;
              const isActive = currentSite === site.id;

              let buttonClass =
                'text-slate-700 hover:text-slate-950 hover:bg-slate-200 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-800';
              if (isCompleted) {
                buttonClass = isActive
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500'
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 hover:text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800 dark:hover:bg-emerald-900/70 dark:hover:text-emerald-100';
              } else if (isActive) {
                buttonClass =
                  'bg-sysdev-navy text-white hover:bg-sysdev-blue dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600';
              }

              let badgeClass =
                'bg-slate-200/80 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300';
              if (isCompleted) {
                badgeClass = isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/80 dark:text-emerald-200';
              } else if (isActive) {
                badgeClass = 'bg-white/15 text-sysdev-gold';
              }

              return (
                <button
                  key={site.id}
                  onClick={() => onSelectSite(site.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer ${buttonClass}`}
                >
                  {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                  <span>{site.label}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${badgeClass}`}>
                    {found}/6
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-zinc-800 p-1 rounded-lg self-end sm:self-auto shrink-0">
            <span className="text-[10px] font-medium text-slate-500 dark:text-zinc-400 px-1.5 hidden md:inline">
              Viewport
            </span>
            <button
              onClick={() => onSelectViewport('desktop')}
              className={`p-1.5 rounded transition cursor-pointer ${
                viewportMode === 'desktop'
                  ? 'bg-white shadow-sm text-slate-900 dark:bg-zinc-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onSelectViewport('tablet')}
              className={`p-1.5 rounded transition cursor-pointer ${
                viewportMode === 'tablet'
                  ? 'bg-white shadow-sm text-slate-900 dark:bg-zinc-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
              title="Tablet View (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onSelectViewport('mobile')}
              className={`p-1.5 rounded transition cursor-pointer ${
                viewportMode === 'mobile'
                  ? 'bg-white shadow-sm text-slate-900 dark:bg-zinc-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
              title="Mobile View (375px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {isTimeUp ? (
        <div className="bg-amber-50 dark:bg-amber-950/60 border-t border-amber-200 dark:border-amber-900 px-4 sm:px-6 py-2">
          <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-2 font-medium">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Time is up. Reporting is locked so you can take screenshots.</span>
            </div>
            <button
              type="button"
              onClick={onFinish}
              className="px-3 py-1 rounded-md bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition cursor-pointer"
            >
              Proceed to Part 1 Summary
            </button>
          </div>
        </div>
      ) : currentSiteFound >= 6 ? (
        <div className="bg-emerald-50 dark:bg-emerald-950/50 border-t border-emerald-200 dark:border-emerald-900 px-4 sm:px-6 py-2">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>
              {allBugsFound
                ? "You found all 18 bugs across all pages. You can finish Part 1 whenever you're ready."
                : 'You found all 6 bugs on this page. You can move on to the next tab.'}
            </span>
          </div>
        </div>
      ) : null}
    </header>
  );
};
