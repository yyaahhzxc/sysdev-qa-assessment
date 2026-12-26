import React, { useState } from 'react';
import { Check, ChevronDown, MapPin, Calendar, Clock } from 'lucide-react';
import { ViewportMode } from '../../types/assessment';

interface SysDEVAssemblyFormProps {
  discoveredBugIds: number[];
  onDiscoverBug: (id: number) => void;
  viewportMode: ViewportMode;
  onInspect?: (e: React.MouseEvent, isBug: boolean, title: string, bugId?: number) => void;
}

export const SysDEVAssemblyForm: React.FC<SysDEVAssemblyFormProps> = ({
  discoveredBugIds,
  onDiscoverBug,
  viewportMode,
  onInspect,
}) => {
  const [fullName, setFullName] = useState<string>('');
  const [studentId, setStudentId] = useState<string>('');
  const [isStudentIdChecked, setIsStudentIdChecked] = useState<boolean>(false);
  const [course, setCourse] = useState<string>('');
  const [memberRole, setMemberRole] = useState<string>('Developer Role');
  const [specificRole, setSpecificRole] = useState<string>('');
  const [hasOpenedSpecificRole, setHasOpenedSpecificRole] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [emailBlurred, setEmailBlurred] = useState<boolean>(false);
  const [confirmEmail, setConfirmEmail] = useState<string>('');
  const [confirmEmailBlurred, setConfirmEmailBlurred] = useState<boolean>(false);
  const [yearLevel, setYearLevel] = useState<string>('1st Year');
  const [consentChecked, setConsentChecked] = useState<boolean>(false);
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState<boolean>(false);

  const handleContextMenu = (e: React.MouseEvent, isBug: boolean, title: string, bugId?: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (onInspect) {
      onInspect(e, isBug, title, bugId);
    } else if (isBug && bugId) {
      onDiscoverBug(bugId);
    }
  };

  const isBugDiscovered = (id: number) => discoveredBugIds.includes(id);

  const isValidEmail = (val: string) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val.trim());

  const handleReset = () => {
    setFullName('');
    setStudentId('');
    setIsStudentIdChecked(false);
    setCourse('');
    setMemberRole('Developer Role');
    setSpecificRole('');
    setHasOpenedSpecificRole(false);
    setEmail('');
    setEmailBlurred(false);
    setConfirmEmail('');
    setConfirmEmailBlurred(false);
    setYearLevel('1st Year');
    setConsentChecked(false);
    setSubmissionStatus(null);
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetNotice(false);
    if (!isValidEmail(email) || !isValidEmail(confirmEmail)) {
      setEmailBlurred(true);
      setConfirmEmailBlurred(true);
      return;
    }
    // Bug #16 & #17: Allows submitting without consent and with mismatched valid emails.
    setSubmissionStatus(
      'Registration confirmed. Your slot is reserved for the General Assembly at Finster Auditorium.'
    );
  };

  const getSpecificRoleOptions = () => {
    if (memberRole === 'Developer Role') {
      return [
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'UI/UX Engineer',
        'DevOps Engineer',
      ];
    }
    if (memberRole === 'Non-Developer Role') {
      // Bug #13: Merges Developer roles into Non-Developer options.
      return [
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'UI/UX Engineer',
        'DevOps Engineer',
        'Project Manager',
        'Quality Assurance Tester',
      ];
    }
    return ['Graphic Designer', 'Content Writer'];
  };

  const handleSelectContextMenu = (
    e: React.MouseEvent<HTMLSelectElement>,
    defaultLabel: string,
    extraBugCheck?: () => { isBug: boolean; title: string; bugId?: number }
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const distFromRight = rect.width - (e.clientX - rect.left);
    if (distFromRight <= 28) {
      handleContextMenu(e, true, 'Dropdown Chevron Missing Right Padding', 18);
      return;
    }
    if (extraBugCheck) {
      const result = extraBugCheck();
      handleContextMenu(e, result.isBug, result.title, result.bugId);
      return;
    }
    handleContextMenu(e, false, defaultLabel);
  };

  return (
    <div className="bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 font-sans min-h-full pb-16 select-none">
      {/* Assembly Header */}
      <header
        className={`bg-sysdev-navy text-white border-b border-slate-800 py-6 ${
          viewportMode === 'mobile' ? 'px-4' : 'px-4 sm:px-8'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            SAMAHAN SysDEV 2026 General Assembly
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Registration form for all SAMAHAN Systems Development members.
          </p>

          {/* Bug #15: Disables wrapping in mobile view, causing horizontal overflow */}
          <div
            onContextMenu={(e) => {
              if (viewportMode === 'mobile') {
                handleContextMenu(e, true, 'Mobile Header Event Details Row Overflows', 15);
              } else {
                handleContextMenu(e, false, 'Event Details Row');
              }
            }}
            className={`mt-3.5 pt-3.5 border-t border-white/15 flex items-center gap-4 text-xs text-slate-200 ${
              viewportMode === 'mobile'
                ? 'whitespace-nowrap flex-nowrap'
                : 'flex-wrap sm:whitespace-normal'
            } ${viewportMode === 'mobile' && isBugDiscovered(15) ? 'bug-discovered overflow-hidden' : ''}`}
          >
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-sysdev-gold shrink-0" />
              <span>Finster Auditorium, AdDU</span>
            </span>
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <Calendar className="w-3.5 h-3.5 text-sysdev-gold shrink-0" />
              <span>January 24, 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <Clock className="w-3.5 h-3.5 text-sysdev-gold shrink-0" />
              <span>1:00 PM - 5:00 PM</span>
            </span>
          </div>
        </div>
      </header>

      <main
        className={`max-w-4xl mx-auto py-8 ${viewportMode === 'mobile' ? 'px-4' : 'px-4 sm:px-8'}`}
      >
        <form
          onSubmit={handleSubmit}
          className={`bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl space-y-7 ${
            viewportMode === 'mobile' ? 'p-5' : 'p-6 sm:p-8'
          }`}
        >
          {/* Section 1: Student Information */}
          <div className="space-y-4">
            <div className="border-b border-slate-200 dark:border-zinc-800 pb-2">
              <h3 className="font-semibold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                1. Student Information
              </h3>
            </div>

            <div
              className={`grid gap-4 ${
                viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onContextMenu={(e) => handleContextMenu(e, false, 'Full Name Input')}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition"
                  required
                />
              </div>

              {/* Bug #14: Accepts non-6-digit student IDs */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Student ID (6 digits) <span className="text-rose-500">*</span>
                </label>
                <div
                  onContextMenu={(e) => {
                    const isInvalidId = !/^\d{6}$/.test(studentId) && studentId.length > 0;
                    const isBug = isInvalidId && isStudentIdChecked;
                    handleContextMenu(
                      e,
                      isBug,
                      'Student ID Accepts Invalid Format',
                      isBug ? 14 : undefined
                    );
                  }}
                  className="relative flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      setIsStudentIdChecked(false);
                    }}
                    placeholder="123456"
                    className={`flex-1 px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs font-mono text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition ${
                      isBugDiscovered(14) ? 'bug-discovered' : ''
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setIsStudentIdChecked(true)}
                    className="px-3 py-2 bg-sysdev-navy hover:bg-sysdev-blue text-white rounded-lg text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                  >
                    {isStudentIdChecked ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      'Check'
                    )}
                  </button>
                </div>
                <p
                  onContextMenu={(e) => {
                    const isInvalidId = !/^\d{6}$/.test(studentId) && studentId.length > 0;
                    const isBug = isInvalidId && isStudentIdChecked;
                    if (isBug) {
                      handleContextMenu(e, true, 'Student ID Accepts Invalid Format', 14);
                    } else {
                      handleContextMenu(e, false, 'Student ID Validation Message');
                    }
                  }}
                  className="text-[11px] text-slate-400 mt-1 font-mono"
                >
                  {isStudentIdChecked ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Student ID accepted.
                    </span>
                  ) : (
                    'Format: 6 numeric digits (e.g., 123456).'
                  )}
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Course <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  onContextMenu={(e) => handleContextMenu(e, false, 'Course Input')}
                  placeholder="e.g., BS Computer Science"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition"
                  required
                />
              </div>

              {/* Bug #18: Chevron icon placed flush against the right edge */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Year Level <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={yearLevel}
                    onChange={(e) => setYearLevel(e.target.value)}
                    onContextMenu={(e) => handleSelectContextMenu(e, 'Year Level Dropdown')}
                    className={`w-full appearance-none pl-3 pr-6 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition cursor-pointer ${
                      isBugDiscovered(18) ? 'bug-discovered' : ''
                    }`}
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="5th Year">5th Year</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Gathering Role */}
          <div className="space-y-4">
            <div className="border-b border-slate-200 dark:border-zinc-800 pb-2">
              <h3 className="font-semibold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                2. Gathering Role
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Pick your role for the breakout sessions.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-[11px] text-slate-600 dark:text-zinc-400 space-y-1.5">
              <p className="font-semibold text-slate-800 dark:text-zinc-200">
                SAMAHAN Systems Development Roles
              </p>
              <p>
                <span className="font-medium text-slate-700 dark:text-zinc-300">Developer:</span>{' '}
                Frontend Developer, Backend Developer, Full Stack Developer, UI/UX Engineer, DevOps Engineer
              </p>
              <p>
                <span className="font-medium text-slate-700 dark:text-zinc-300">Non-Developer:</span>{' '}
                Project Manager, Quality Assurance Tester
              </p>
              <p>
                <span className="font-medium text-slate-700 dark:text-zinc-300">Creative:</span>{' '}
                Graphic Designer, Content Writer
              </p>
            </div>

            <div
              className={`grid gap-4 ${
                viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Member Role <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={memberRole}
                    onChange={(e) => {
                      setMemberRole(e.target.value);
                      setSpecificRole('');
                      setHasOpenedSpecificRole(false);
                    }}
                    onContextMenu={(e) => handleSelectContextMenu(e, 'Member Role Dropdown')}
                    className={`w-full appearance-none pl-3 pr-6 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition cursor-pointer ${
                      isBugDiscovered(18) ? 'bug-discovered' : ''
                    }`}
                  >
                    <option value="Developer Role">Developer Role</option>
                    <option value="Non-Developer Role">Non-Developer Role</option>
                    <option value="Creative Role">Creative Role</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Bug #13 & #18 */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Specific Role <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={specificRole}
                    onMouseDown={(e) => {
                      if (e.button === 0) setHasOpenedSpecificRole(true);
                    }}
                    onKeyDown={(e) => {
                      if (
                        e.key === 'Enter' ||
                        e.key === ' ' ||
                        e.key === 'ArrowDown' ||
                        e.key === 'ArrowUp'
                      ) {
                        setHasOpenedSpecificRole(true);
                      }
                    }}
                    onChange={(e) => {
                      setSpecificRole(e.target.value);
                      setHasOpenedSpecificRole(true);
                    }}
                    onContextMenu={(e) =>
                      handleSelectContextMenu(e, 'Specific Role Dropdown', () => {
                        const isBug13 =
                          memberRole === 'Non-Developer Role' && hasOpenedSpecificRole;
                        return {
                          isBug: isBug13,
                          title: isBug13
                            ? 'Non-Developer Filter Includes Developer Roles'
                            : 'Specific Role Dropdown',
                          bugId: isBug13 ? 13 : undefined,
                        };
                      })
                    }
                    required
                    className={`w-full appearance-none pl-3 pr-6 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition cursor-pointer ${
                      (memberRole === 'Non-Developer Role' && isBugDiscovered(13)) ||
                      isBugDiscovered(18)
                        ? 'bug-discovered'
                        : ''
                    }`}
                  >
                    <option value="" disabled>
                      Select specific role...
                    </option>
                    {getSpecificRoleOptions().map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Email Verification */}
          <div className="space-y-4">
            <div className="border-b border-slate-200 dark:border-zinc-800 pb-2">
              <h3 className="font-semibold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                3. Email Verification
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Enter and confirm your Ateneo de Davao address (
                <code className="font-mono text-[11px] bg-slate-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
                  @addu.edu.ph
                </code>
                ) for check-in passes.
              </p>
            </div>

            <div
              className={`grid gap-4 ${
                viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  AdDU Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailBlurred(false);
                  }}
                  onBlur={() => setEmailBlurred(true)}
                  onContextMenu={(e) => handleContextMenu(e, false, 'Primary Email Input')}
                  placeholder="name@addu.edu.ph"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs font-mono text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition"
                  required
                />
                {emailBlurred && email.trim() !== '' && !isValidEmail(email) && (
                  <p className="mt-1.5 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                    Please enter a valid email address.
                  </p>
                )}
              </div>

              {/* Bug #17: Displays "Emails match!" unconditionally after blur for valid emails */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Confirm AdDU Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={confirmEmail}
                  onChange={(e) => {
                    setConfirmEmail(e.target.value);
                    setConfirmEmailBlurred(false);
                  }}
                  onBlur={() => setConfirmEmailBlurred(true)}
                  onContextMenu={(e) => {
                    const isBug17 =
                      confirmEmailBlurred &&
                      isValidEmail(email) &&
                      isValidEmail(confirmEmail) &&
                      email.trim() !== confirmEmail.trim();
                    handleContextMenu(
                      e,
                      isBug17,
                      isBug17
                        ? 'Emails Match Indicator Ignores Mismatch'
                        : 'Confirm Email Input',
                      isBug17 ? 17 : undefined
                    );
                  }}
                  placeholder="name@addu.edu.ph"
                  className={`w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs font-mono text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition ${
                    isBugDiscovered(17) ? 'bug-discovered' : ''
                  }`}
                  required
                />
                {confirmEmailBlurred && confirmEmail.trim() !== '' && !isValidEmail(confirmEmail) ? (
                  <p className="mt-1.5 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                    Please enter a valid email address.
                  </p>
                ) : (
                  confirmEmailBlurred &&
                  isValidEmail(email) &&
                  isValidEmail(confirmEmail) && (
                    <p
                      onContextMenu={(e) =>
                        handleContextMenu(
                          e,
                          email.trim() !== confirmEmail.trim(),
                          'Emails Match Indicator Ignores Mismatch',
                          email.trim() !== confirmEmail.trim() ? 17 : undefined
                        )
                      }
                      className="mt-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold cursor-pointer w-max"
                    >
                      Emails match!
                    </p>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Section 4: Consent */}
          <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-zinc-800">
            {/* Bug #16: Required consent checkbox is not enforced on submit */}
            <div
              onClick={() => setConsentChecked((prev) => !prev)}
              onContextMenu={(e) => {
                const isBug16 = Boolean(submissionStatus) && !consentChecked;
                handleContextMenu(
                  e,
                  isBug16,
                  isBug16
                    ? 'Form Submits Without Required Consent'
                    : 'Consent Checkbox',
                  isBug16 ? 16 : undefined
                );
              }}
              className="p-4 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 hover:border-slate-300 dark:hover:border-zinc-700 transition flex items-start gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                onClick={(e) => e.stopPropagation()}
                className="w-4 h-4 mt-0.5 rounded text-sysdev-navy cursor-pointer shrink-0"
              />
              <div className="flex-1 min-w-0 text-xs leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-white block">
                  I confirm my attendance and agree to follow the SAMAHAN SysDEV Code of Conduct{' '}
                  <span className="text-rose-500 font-bold">*</span>
                </span>
                <span className="text-slate-500 dark:text-zinc-400 block mt-0.5">
                  I certify that the details above are accurate for my student profile at AdDU.
                </span>
              </div>
            </div>

            {resetNotice && (
              <div className="p-3 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-xs text-slate-700 dark:text-zinc-200">
                Form fields cleared.
              </div>
            )}

            {submissionStatus && (
              <div
                onContextMenu={(e) => {
                  const isBug16 = !consentChecked;
                  handleContextMenu(
                    e,
                    isBug16,
                    'Form Submits Without Required Consent',
                    isBug16 ? 16 : undefined
                  );
                }}
                className={`p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 text-xs font-medium flex items-center gap-2 cursor-pointer ${
                  !consentChecked && isBugDiscovered(16) ? 'bug-discovered' : ''
                }`}
              >
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{submissionStatus}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onContextMenu={(e) => handleContextMenu(e, false, 'Reset Fields Button')}
                onClick={handleReset}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 font-medium text-xs hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                Reset Fields
              </button>

              <button
                type="submit"
                onContextMenu={(e) => handleContextMenu(e, false, 'Submit Registration Button')}
                className="px-5 py-2 bg-sysdev-navy hover:bg-sysdev-blue text-white rounded-lg font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>Submit Registration</span>
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};
