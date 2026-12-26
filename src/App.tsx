import React, { useState, useEffect, useCallback } from 'react';
import {
  CandidateInfo,
  AssessmentStep,
  BugSiteId,
  ViewportMode,
  ToastMessage,
  GitHubIssueDraft,
} from './types/assessment';
import { BUGS_DATA } from './data/bugsData';
import { Onboarding } from './components/Onboarding';
import { Header } from './components/Header';
import { ToastContainer } from './components/ToastContainer';
import { SysDEVOrgPage } from './components/sites/SysDEVOrgPage';
import { SysDEVMerchSite } from './components/sites/SysDEVMerchSite';
import { SysDEVAssemblyForm } from './components/sites/SysDEVAssemblyForm';
import { ResultsScreen } from './components/results/ResultsScreen';
import { GithubIssueSimulator } from './components/results/GithubIssueSimulator';
import { FinalReport } from './components/results/FinalReport';
import { InspectContextMenu, ContextMenuTarget } from './components/common/InspectContextMenu';

const STORAGE_KEY = 'sysdev_qa_assessment_v2';
const ASSESSMENT_DURATION_SECONDS = 1800;

interface StoredSession {
  step: AssessmentStep;
  candidate: CandidateInfo;
  endsAt: number | null;
  timeRemaining: number;
  isTimeUp: boolean;
  discoveredBugIds: number[];
  currentSite: BugSiteId;
  viewportMode: ViewportMode;
  submittedIssues: GitHubIssueDraft[];
}

function loadSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSession>;
    if (!parsed.step || !parsed.candidate) return null;
    const computedRemaining =
      parsed.step === 'assessment' && typeof parsed.endsAt === 'number'
        ? Math.max(0, Math.ceil((parsed.endsAt - Date.now()) / 1000))
        : typeof parsed.timeRemaining === 'number'
        ? parsed.timeRemaining
        : ASSESSMENT_DURATION_SECONDS;
    const isTimeUp = Boolean(
      parsed.isTimeUp || (parsed.step === 'assessment' && computedRemaining <= 0)
    );

    return {
      step: parsed.step,
      candidate: parsed.candidate,
      endsAt: isTimeUp ? null : parsed.endsAt ?? null,
      timeRemaining: isTimeUp ? 0 : computedRemaining,
      isTimeUp,
      discoveredBugIds: Array.isArray(parsed.discoveredBugIds) ? parsed.discoveredBugIds : [],
      currentSite: parsed.currentSite ?? 'org',
      viewportMode: parsed.viewportMode ?? 'desktop',
      submittedIssues: Array.isArray(parsed.submittedIssues) ? parsed.submittedIssues : [],
    };
  } catch {
    return null;
  }
}

export const App: React.FC = () => {
  const [initial] = useState<StoredSession | null>(() => loadSession());

  const [step, setStep] = useState<AssessmentStep>(initial?.step ?? 'onboarding');
  const [candidate, setCandidate] = useState<CandidateInfo>(
    initial?.candidate ?? { fullName: '', email: '' }
  );
  const [endsAt, setEndsAt] = useState<number | null>(initial?.endsAt ?? null);
  const [timeRemaining, setTimeRemaining] = useState<number>(
    initial?.timeRemaining ?? ASSESSMENT_DURATION_SECONDS
  );
  const [isTimeUp, setIsTimeUp] = useState<boolean>(initial?.isTimeUp ?? false);
  const [showTimeUpModal, setShowTimeUpModal] = useState<boolean>(
    Boolean(initial?.step === 'assessment' && initial?.isTimeUp)
  );
  const [discoveredBugIds, setDiscoveredBugIds] = useState<number[]>(
    initial?.discoveredBugIds ?? []
  );
  const [currentSite, setCurrentSite] = useState<BugSiteId>(initial?.currentSite ?? 'org');
  const [viewportMode, setViewportMode] = useState<ViewportMode>(
    initial?.viewportMode ?? 'desktop'
  );
  const [submittedIssues, setSubmittedIssues] = useState<GitHubIssueDraft[]>(
    initial?.submittedIssues ?? []
  );
  const [contextMenuTarget, setContextMenuTarget] = useState<ContextMenuTarget | null>(null);
  const [showWarningModal, setShowWarningModal] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 6000);
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Persist session state so accidental refreshes do not reset progress or timer.
  useEffect(() => {
    if (step === 'onboarding') {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    const payload: StoredSession = {
      step,
      candidate,
      endsAt,
      timeRemaining,
      isTimeUp,
      discoveredBugIds,
      currentSite,
      viewportMode,
      submittedIssues,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors (e.g., large base64 screenshot attachments).
    }
  }, [step, candidate, endsAt, timeRemaining, isTimeUp, discoveredBugIds, currentSite, viewportMode, submittedIssues]);

  // Derive remaining seconds from endsAt so refreshing never pauses or resets the clock.
  useEffect(() => {
    if (step !== 'assessment' || endsAt === null) return;

    const tick = () => {
      const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setTimeRemaining(remaining);
      if (remaining <= 0) {
        setEndsAt(null);
        setIsTimeUp(true);
        setShowTimeUpModal(true);
        setContextMenuTarget(null);
      }
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [step, endsAt]);

  const basePoints = discoveredBugIds.length * 100;
  const speedBonus =
    timeRemaining > 0 && discoveredBugIds.length > 0 ? Math.floor(timeRemaining / 5) : 0;
  const perfectBonus = discoveredBugIds.length === BUGS_DATA.length ? 100 : 0;
  const totalScore = Math.max(0, basePoints + speedBonus + perfectBonus);

  const handleStartAssessment = (info: CandidateInfo) => {
    setCandidate(info);
    setDiscoveredBugIds([]);
    setSubmittedIssues([]);
    setCurrentSite('org');
    setViewportMode('desktop');
    setTimeRemaining(ASSESSMENT_DURATION_SECONDS);
    setEndsAt(Date.now() + ASSESSMENT_DURATION_SECONDS * 1000);
    setIsTimeUp(false);
    setShowTimeUpModal(false);
    setStep('assessment');
    addToast({
      type: 'info',
      title: 'Assessment started',
      message: 'Check all three tabs across desktop, tablet, and mobile to find 18 bugs.',
    });
  };

  const handleDiscoverBug = (bugId: number) => {
    if (isTimeUp) return;
    if (discoveredBugIds.includes(bugId)) {
      addToast({
        type: 'already_found',
        title: 'Already logged',
        message: `Bug #${bugId} is already in your found list.`,
      });
      return;
    }

    const bugMeta = BUGS_DATA.find((b) => b.id === bugId);
    if (!bugMeta) return;

    setDiscoveredBugIds((prev) => [...prev, bugId]);
    addToast({
      type: 'bug_found',
      title: 'Bug found',
      message: bugMeta.title,
      points: bugMeta.points,
    });

    if (discoveredBugIds.length + 1 === BUGS_DATA.length) {
      addToast({
        type: 'bug_found',
        title: 'All 18 bugs found',
        message: 'You caught every defect in the sandbox.',
        points: 100,
      });
    }
  };

  const handleInvalidReport = () => {
    addToast({
      type: 'info',
      title: 'No defect found here',
      message: 'Try testing interactions or checking other viewport sizes.',
    });
  };

  const handleFinishPart1 = () => {
    if (isTimeUp) {
      setShowTimeUpModal(false);
      setStep('results');
      return;
    }
    setShowWarningModal(true);
  };

  const confirmFinishPart1 = () => {
    setShowWarningModal(false);
    setShowTimeUpModal(false);
    setEndsAt(null);
    setStep('results');
    addToast({
      type: 'info',
      title: 'Part 1 complete',
      message: 'Review your summary before drafting tickets in Part 2.',
    });
  };

  const handleProceedToGithub = () => {
    setStep('github_issues');
  };

  const handleFinishIssues = (issues: GitHubIssueDraft[]) => {
    setSubmittedIssues(issues);
    setStep('final_report');
  };

  const handleRestart = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCandidate({ fullName: '', email: '' });
    setDiscoveredBugIds([]);
    setSubmittedIssues([]);
    setEndsAt(null);
    setIsTimeUp(false);
    setShowTimeUpModal(false);
    setTimeRemaining(ASSESSMENT_DURATION_SECONDS);
    setCurrentSite('org');
    setViewportMode('desktop');
    setStep('onboarding');
  };

  const handleInspect = (
    e: React.MouseEvent,
    isBug: boolean,
    title: string,
    bugId?: number
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (isTimeUp) return;
    setContextMenuTarget({
      x: e.clientX,
      y: e.clientY,
      isBug,
      bugId,
      elementTitle: title,
    });
  };

  const renderActiveSite = () => {
    if (currentSite === 'org') {
      return (
        <SysDEVOrgPage
          discoveredBugIds={discoveredBugIds}
          onDiscoverBug={handleDiscoverBug}
          viewportMode={viewportMode}
          onInspect={handleInspect}
        />
      );
    }
    if (currentSite === 'merch') {
      return (
        <SysDEVMerchSite
          discoveredBugIds={discoveredBugIds}
          onDiscoverBug={handleDiscoverBug}
          viewportMode={viewportMode}
          onInspect={handleInspect}
        />
      );
    }
    return (
      <SysDEVAssemblyForm
        discoveredBugIds={discoveredBugIds}
        onDiscoverBug={handleDiscoverBug}
        viewportMode={viewportMode}
        onInspect={handleInspect}
      />
    );
  };

  return (
    <div
      className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 font-sans antialiased selection:bg-sysdev-navy selection:text-sysdev-gold"
      onClick={() => setContextMenuTarget(null)}
    >
      <InspectContextMenu
        target={contextMenuTarget}
        onClose={() => setContextMenuTarget(null)}
        onReportBug={handleDiscoverBug}
        onReportInvalid={handleInvalidReport}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {showTimeUpModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-6 rounded-xl shadow-lg max-w-md w-full">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              Time's Up
            </h3>
            <p className="text-slate-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
              Your 30-minute timer has ended. Make sure you've screenshotted all the bugs you found before moving on. If you stay on the page, bug reporting will be locked so you can take screenshots.
            </p>
            <div className="flex flex-wrap gap-2 justify-end">
              <button
                onClick={() => setShowTimeUpModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                Stay on Page
              </button>
              <button
                onClick={confirmFinishPart1}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-sysdev-navy text-white hover:bg-sysdev-blue dark:bg-sysdev-gold dark:text-sysdev-dark dark:hover:bg-sysdev-goldHover transition cursor-pointer"
              >
                Proceed to Part 1 Summary
              </button>
            </div>
          </div>
        </div>
      )}

      {showWarningModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-6 rounded-xl shadow-lg max-w-sm w-full">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              Finish Part 1?
            </h3>
            <p className="text-slate-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
              Make sure you already saved screenshots of the bugs you want to document in Part 2. You cannot return to the sandbox after continuing.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowWarningModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                Keep Testing
              </button>
              <button
                onClick={confirmFinishPart1}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-sysdev-navy text-white hover:bg-sysdev-blue dark:bg-sysdev-gold dark:text-sysdev-dark dark:hover:bg-sysdev-goldHover transition cursor-pointer"
              >
                Continue to Part 2
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 'onboarding' && <Onboarding onStart={handleStartAssessment} />}

      {step === 'assessment' && (
        <div className="flex flex-col h-screen overflow-hidden">
          <Header
            candidate={candidate}
            timeRemaining={timeRemaining}
            discoveredBugIds={discoveredBugIds}
            currentSite={currentSite}
            onSelectSite={setCurrentSite}
            viewportMode={viewportMode}
            onSelectViewport={setViewportMode}
            onFinish={handleFinishPart1}
            isTimeUp={isTimeUp}
          />

          <main
            className={`flex-1 min-h-0 transition-colors duration-200 flex justify-center items-start ${
              viewportMode === 'desktop'
                ? 'bg-white dark:bg-zinc-950 w-full p-0 m-0 overflow-hidden'
                : 'bg-slate-200/80 dark:bg-zinc-900 py-8 px-4 overflow-auto'
            }`}
          >
            {viewportMode === 'desktop' ? (
              <div
                onContextMenu={(e) => {
                  e.preventDefault();
                  if (isTimeUp) return;
                  setContextMenuTarget({
                    x: e.clientX,
                    y: e.clientY,
                    isBug: false,
                    elementTitle: 'Page Background',
                  });
                }}
                className="w-full min-w-full max-w-none h-full bg-white dark:bg-zinc-950 overflow-y-auto overflow-x-hidden"
              >
                <div className={isTimeUp ? 'pointer-events-none select-none' : ''}>
                  {renderActiveSite()}
                </div>
              </div>
            ) : (
              <div
                className={`transition-all duration-300 bg-slate-900 dark:bg-zinc-800 shadow-lg mx-auto overflow-hidden shrink-0 ${
                  viewportMode === 'tablet'
                    ? 'w-[768px] min-w-[768px] max-w-[768px] h-[1024px] rounded-[32px] p-3'
                    : 'w-[375px] min-w-[375px] max-w-[375px] h-[812px] rounded-[38px] p-3'
                }`}
              >
                <div
                  onContextMenu={(e) => {
                    e.preventDefault();
                    if (isTimeUp) return;
                    setContextMenuTarget({
                      x: e.clientX,
                      y: e.clientY,
                      isBug: false,
                      elementTitle: 'Page Background',
                    });
                  }}
                  className={`w-full h-full bg-white dark:bg-zinc-950 overflow-y-auto overflow-x-hidden device-screen-container ${
                    viewportMode === 'tablet' ? 'rounded-[22px]' : 'rounded-[28px]'
                  }`}
                >
                  <div className={isTimeUp ? 'pointer-events-none select-none' : ''}>
                    {renderActiveSite()}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      )}

      {step === 'results' && (
        <ResultsScreen
          candidate={candidate}
          score={totalScore}
          discoveredBugIds={discoveredBugIds}
          timeRemaining={timeRemaining}
          onProceedToGithub={handleProceedToGithub}
        />
      )}

      {step === 'github_issues' && (
        <GithubIssueSimulator
          candidate={candidate}
          onFinish={handleFinishIssues}
          onIssuesChange={setSubmittedIssues}
          discoveredBugIds={discoveredBugIds}
          initialIssues={submittedIssues}
        />
      )}

      {step === 'final_report' && (
        <FinalReport
          candidate={candidate}
          score={totalScore}
          discoveredBugIds={discoveredBugIds}
          timeRemaining={timeRemaining}
          submittedIssues={submittedIssues}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
};
