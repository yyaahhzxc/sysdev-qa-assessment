import React, { useState } from 'react';
import { CandidateInfo, GitHubIssueDraft } from '../../types/assessment';
import { BUGS_DATA } from '../../data/bugsData';
import { MarkdownContent } from '../../utils/markdown';
import {
  Github,
  Plus,
  Check,
  FileText,
  ArrowRight,
  Copy,
  ImageIcon,
  Paperclip,
  Edit2,
  Trash2,
  Bug,
  AlertCircle,
} from 'lucide-react';

interface GithubIssueSimulatorProps {
  candidate: CandidateInfo;
  onFinish?: (issues: GitHubIssueDraft[]) => void;
  onFinishPortfolio?: (issues: GitHubIssueDraft[]) => void;
  discoveredBugIds?: number[];
  initialIssues?: GitHubIssueDraft[];
}

function createTicketId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ticket-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const TICKET_TEMPLATE = `### Type
[Specify: Bug, UI/UX Problem, Accessibility Issue, etc.]

### Page/Section
[Specify which tab and section this was found]

### Detailed Bug Description
[Describe what happens vs what should happen]

### Step-by-Step Reproduction Procedure
1. Navigate to Tab: [SysDEV Website / Merch Site / GA Registration]
2. Perform action: [e.g., Click 'Add to Cart' or switch to Mobile view]
3. Observe defect: [Describe the incorrect behavior]

### Expected Output vs. Actual Output
- Expected Output: [Correct behavior]
- Actual Output: [Observed behavior]

### Environment
- OS / Browser: [e.g., Windows / Chrome]`;

export const GithubIssueSimulator: React.FC<GithubIssueSimulatorProps> = ({
  onFinish,
  onFinishPortfolio,
  discoveredBugIds = [],
  initialIssues = [],
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [attachedFileName, setAttachedFileName] = useState<string | null>(null);
  const [attachedFileDataUrl, setAttachedFileDataUrl] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedIssues, setSubmittedIssues] = useState<GitHubIssueDraft[]>(initialIssues);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [showShortSubmitModal, setShowShortSubmitModal] = useState(false);

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(TICKET_TEMPLATE);
    setCopyFeedback('Template copied to clipboard.');
    setTimeout(() => setCopyFeedback(null), 3000);
  };

  const handleInsertTemplate = () => {
    setDescription(TICKET_TEMPLATE);
    setFormError(null);
    setCopyFeedback('Template inserted into the editor.');
    setTimeout(() => setCopyFeedback(null), 3000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAttachedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setAttachedFileDataUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setFormError('Enter both an issue title and a description before adding the ticket.');
      return;
    }

    setFormError(null);
    const ticketBody =
      description.trim() +
      (attachedFileName ? `\n\n**Attachment:** \`${attachedFileName}\`` : '');

    const newIssue: GitHubIssueDraft = {
      id: editingId ?? createTicketId(),
      title: title.trim(),
      markdownContent: ticketBody,
      label: 'Bug Report',
      submitted: true,
      attachmentDataUrl: attachedFileDataUrl || undefined,
    };

    setSubmittedIssues((prev) => [newIssue, ...prev]);
    setTitle('');
    setDescription('');
    setAttachedFileName(null);
    setAttachedFileDataUrl(null);
    setEditingId(null);
    setIsPreviewMode(false);
  };

  const handleEditIssue = (issue: GitHubIssueDraft) => {
    setTitle(issue.title);
    const attachmentPattern = /\n\n\*\*Attachment:\*\* (?:`(.*?)`|\[(.*?)\])$/;
    const match = issue.markdownContent.match(attachmentPattern);
    const cleaned = issue.markdownContent.replace(attachmentPattern, '');
    setDescription(cleaned);
    setAttachedFileName(match ? match[1] || match[2] || null : null);
    setAttachedFileDataUrl(issue.attachmentDataUrl || null);
    setEditingId(issue.id);
    setFormError(null);
    setIsPreviewMode(false);
    setSubmittedIssues((prev) => prev.filter((i) => i.id !== issue.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const confirmDeleteIssue = () => {
    if (!pendingDeleteId) return;
    setSubmittedIssues((prev) => prev.filter((i) => i.id !== pendingDeleteId));
    setPendingDeleteId(null);
  };

  const finishNow = () => {
    setShowShortSubmitModal(false);
    if (onFinishPortfolio) onFinishPortfolio(submittedIssues);
    else if (onFinish) onFinish(submittedIssues);
  };

  const handleComplete = () => {
    if (submittedIssues.length < 3) {
      setShowShortSubmitModal(true);
      return;
    }
    finishNow();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased pb-24 selection:bg-sysdev-gold selection:text-sysdev-dark">
      {/* Delete confirmation modal */}
      {pendingDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-5 max-w-sm w-full space-y-4">
            <h3 className="text-sm font-semibold text-white">Delete this ticket?</h3>
            <p className="text-xs text-zinc-400">
              This removes the drafted issue from your list. You cannot undo this.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-300 border border-zinc-700 hover:bg-zinc-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteIssue}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fewer than 3 tickets confirmation modal */}
      {showShortSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-5 max-w-sm w-full space-y-4">
            <h3 className="text-sm font-semibold text-white">Fewer than 3 tickets drafted</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              You have {submittedIssues.length} ticket{submittedIssues.length === 1 ? '' : 's'} submitted. Part 2 asks for 3. Generate the final report anyway?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowShortSubmitModal(false)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-300 border border-zinc-700 hover:bg-zinc-800 cursor-pointer"
              >
                Keep Drafting
              </button>
              <button
                type="button"
                onClick={finishNow}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sysdev-gold hover:bg-sysdev-goldHover text-sysdev-dark cursor-pointer"
              >
                Generate Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <header className="bg-zinc-900 border-b border-zinc-800 px-4 sm:px-8 py-3 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Github className="w-5 h-5 text-white shrink-0" />
            <div className="flex items-center gap-1.5 text-xs font-mono">
              <span className="text-zinc-400">samahan-sysdev</span>
              <span className="text-zinc-600">/</span>
              <span className="text-white font-semibold bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                qa-bug-reports-2026
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${
                submittedIssues.length >= 3
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                  : 'bg-zinc-950 text-zinc-300 border-zinc-700'
              }`}
            >
              {submittedIssues.length} / 3 tickets
            </span>

            <button
              onClick={handleComplete}
              className="px-4 py-1.5 bg-sysdev-gold hover:bg-sysdev-goldHover text-sysdev-dark rounded-lg font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>Generate Final Report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        {/* Found bugs reference (selectable so applicants can copy titles) */}
        {discoveredBugIds.length > 0 && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center gap-2">
              <Bug className="w-4 h-4 text-emerald-400 shrink-0" />
              <h4 className="text-xs font-semibold text-white">
                Bugs Found in Part 1 ({discoveredBugIds.length})
              </h4>
            </div>
            <div className="p-4 flex flex-col gap-4 max-h-60 overflow-y-auto">
              {(['org', 'merch', 'assembly'] as const).map((siteId) => {
                const siteBugs = discoveredBugIds
                  .map((id) => BUGS_DATA.find((b) => b.id === id))
                  .filter((b): b is NonNullable<typeof b> => Boolean(b && b.siteId === siteId))
                  .sort((a, b) => a.id - b.id);

                if (siteBugs.length === 0) return null;

                const siteNames: Record<string, string> = {
                  org: 'Tab 1: SysDEV Website',
                  merch: 'Tab 2: Merch Site',
                  assembly: 'Tab 3: GA Registration',
                };

                return (
                  <div key={siteId} className="space-y-1.5">
                    <h5 className="font-medium text-zinc-400 text-[11px] uppercase tracking-wider">
                      {siteNames[siteId]}
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {siteBugs.map((bug) => (
                        <div key={bug.id} className="flex items-start gap-2 text-xs font-mono">
                          <span className="text-zinc-500 shrink-0">{bug.id}.</span>
                          <span className="text-zinc-200">{bug.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Template Box */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-sysdev-gold shrink-0" />
              <h4 className="text-xs font-semibold text-white">Issue Description Template</h4>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-md text-xs font-medium transition flex items-center gap-1.5 border border-zinc-700 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
              <button
                type="button"
                onClick={handleInsertTemplate}
                className="px-3 py-1 bg-zinc-100 hover:bg-white text-zinc-900 rounded-md text-xs font-semibold transition cursor-pointer"
              >
                Insert into Editor
              </button>
            </div>
          </div>

          {copyFeedback && (
            <div className="bg-emerald-950/60 text-emerald-300 px-4 py-1.5 text-xs flex items-center gap-1.5 border-b border-emerald-900">
              <Check className="w-3.5 h-3.5" />
              <span>{copyFeedback}</span>
            </div>
          )}

          <pre className="p-4 font-mono text-xs text-zinc-400 bg-zinc-950 max-h-48 overflow-y-auto leading-relaxed whitespace-pre-wrap">
            {TICKET_TEMPLATE}
          </pre>
        </div>

        {/* Issue Form */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-4 gap-3">
            <h2 className="text-sm font-semibold text-white">
              {editingId ? 'Edit Issue Ticket' : 'New Issue Ticket'}
            </h2>

            <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800 text-xs w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsPreviewMode(false)}
                className={`flex-1 sm:flex-none px-3 py-1 rounded-md transition cursor-pointer ${
                  !isPreviewMode
                    ? 'bg-zinc-800 text-white font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Write
              </button>
              <button
                type="button"
                onClick={() => setIsPreviewMode(true)}
                className={`flex-1 sm:flex-none px-3 py-1 rounded-md transition cursor-pointer ${
                  isPreviewMode
                    ? 'bg-zinc-800 text-white font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Preview
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmitIssue} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Issue Title <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setFormError(null);
                }}
                placeholder="e.g., Cart quantity allows negative values on Merch Site"
                className="w-full px-3.5 py-2 rounded-lg bg-zinc-950 text-white text-sm border border-zinc-700 focus:outline-none focus:border-sysdev-gold transition placeholder-zinc-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Description (Markdown) <span className="text-rose-400">*</span>
              </label>

              {!isPreviewMode ? (
                <textarea
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setFormError(null);
                  }}
                  rows={11}
                  placeholder="Insert or paste the template above, then fill in reproduction steps, expected vs actual output, and environment details."
                  className="w-full p-3.5 rounded-lg bg-zinc-950 text-zinc-200 font-mono text-xs leading-relaxed border border-zinc-700 focus:outline-none focus:border-sysdev-gold transition placeholder-zinc-600 resize-y"
                />
              ) : (
                <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-700 min-h-[240px] space-y-3">
                  <h3 className="font-semibold text-sm text-white border-b border-zinc-800 pb-2">
                    {title || 'Untitled Ticket'}
                  </h3>
                  {description.trim() ? (
                    <MarkdownContent content={description} tone="dark" />
                  ) : (
                    <p className="text-xs text-zinc-500">No description written yet.</p>
                  )}
                  {attachedFileName && (
                    <div className="mt-3 p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg font-mono text-xs flex items-center gap-2 text-zinc-300">
                      <ImageIcon className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>{attachedFileName}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5 flex items-center gap-1.5">
                <Paperclip className="w-3.5 h-3.5" />
                <span>Attach Screenshot</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-zinc-800 file:text-zinc-200 hover:file:bg-zinc-700 cursor-pointer bg-zinc-950 border border-zinc-700 p-2 rounded-lg"
                />
                {attachedFileName && (
                  <button
                    type="button"
                    onClick={() => {
                      setAttachedFileName(null);
                      setAttachedFileDataUrl(null);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-rose-400 hover:text-rose-300 font-medium cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {formError && (
              <div className="flex items-center gap-2 p-2.5 text-xs text-rose-300 bg-rose-950/40 border border-rose-900 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-zinc-400">
                Drafted tickets are included in your printable final report.
              </span>

              <button
                type="submit"
                className="px-5 py-2 bg-sysdev-gold hover:bg-sysdev-goldHover text-sysdev-dark rounded-lg font-semibold text-xs transition flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{editingId ? 'Save Changes' : 'Add Ticket'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Submitted Tickets */}
        {submittedIssues.length > 0 && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white border-b border-zinc-800 pb-3">
              Submitted Tickets ({submittedIssues.length})
            </h3>

            <div className="space-y-3">
              {submittedIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <h4 className="font-semibold text-sm text-white truncate">{issue.title}</h4>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditIssue(issue)}
                        className="p-1.5 text-zinc-400 hover:text-white transition cursor-pointer"
                        title="Edit Ticket"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(issue.id)}
                        className="p-1.5 text-zinc-400 hover:text-rose-400 transition cursor-pointer"
                        title="Delete Ticket"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-zinc-900 p-3.5 rounded-lg border border-zinc-800">
                    <MarkdownContent content={issue.markdownContent} tone="dark" />
                  </div>

                  {issue.attachmentDataUrl && (
                    <img
                      src={issue.attachmentDataUrl}
                      alt="Attached Screenshot"
                      className="max-h-48 object-contain rounded-lg border border-zinc-700"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
