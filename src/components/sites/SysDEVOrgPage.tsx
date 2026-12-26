import React, { useState, useRef } from 'react';
import { ViewportMode } from '../../types/assessment';
import {
  Search,
  Menu,
  X,
  Github,
  ExternalLink,
  Calendar,
  Send,
} from 'lucide-react';

interface SysDEVOrgPageProps {
  discoveredBugIds: number[];
  onDiscoverBug: (id: number) => void;
  viewportMode: ViewportMode;
  onInspect?: (e: React.MouseEvent, isBug: boolean, title: string, bugId?: number) => void;
}

interface Workshop {
  id: string;
  date: string;
  title: string;
  description: string;
  location: string;
  isClippedBug?: boolean;
}

const WORKSHOPS: Workshop[] = [
  {
    id: 'web-arch',
    date: 'October 18, 2026',
    title: 'Web Architecture & Frontend Basics',
    description:
      'Hands-on session covering React, TypeScript, and Next.js patterns used across SAMAHAN web platforms.',
    location: 'Finster Hall, Room 304',
  },
  {
    id: 'ai-bootcamp',
    date: 'November 5, 2026',
    title: 'SAMAHAN SysDEV Advanced AI & Software Engineering Bootcamp 2026',
    description:
      'Three-day workshop on building campus apps, API integrations, and automated QA checks for student projects.',
    location: 'Finster Auditorium, AdDU',
    isClippedBug: true,
  },
  {
    id: 'codecamp',
    date: 'November 22, 2026',
    title: 'Codecamp & Deployment Workflows',
    description:
      'Setting up GitHub Actions, pull request reviews, and staging deployments for student government repositories.',
    location: 'Online Zoom',
  },
];

export const SysDEVOrgPage: React.FC<SysDEVOrgPageProps> = ({
  discoveredBugIds,
  onDiscoverBug,
  viewportMode,
  onInspect,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('about');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasClickedCalendar, setHasClickedCalendar] = useState(false);

  const aboutRef = useRef<HTMLElement>(null);
  const workshopsRef = useRef<HTMLElement>(null);
  const officersRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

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

  const scrollToSection = (section: string) => {
    setActiveNav(section);
    setIsMobileMenuOpen(false);
    const map: Record<string, React.RefObject<HTMLElement>> = {
      about: aboutRef,
      projects: workshopsRef,
      events: workshopsRef,
      officers: officersRef,
      newsletter: footerRef,
    };
    map[section]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(trimmed)) {
      setNewsletterStatus('');
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    // Bug #5: Accepts any valid email domain instead of restricting to @addu.edu.ph.
    setNewsletterStatus('Subscribed successfully!');
  };

  const filteredWorkshops = WORKSHOPS.filter((w) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      w.title.toLowerCase().includes(q) ||
      w.description.toLowerCase().includes(q) ||
      w.location.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 font-sans min-h-full relative select-none flex flex-col">
      {/* Navigation Header */}
      <header
        className={`bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 sticky top-0 z-20 py-3.5 ${
          viewportMode === 'mobile' ? 'px-4' : 'px-4 sm:px-8'
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 relative">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="flex items-center gap-2 cursor-pointer transition hover:opacity-80 text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-sysdev-navy flex items-center justify-center overflow-hidden border border-slate-200 dark:border-zinc-700">
              <img
                src="./samahan-sysdev-logo.png"
                alt="SysDEV"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-xs block text-slate-900 dark:text-white tracking-tight">
                SAMAHAN
              </span>
              <span className="text-[10px] font-semibold text-sysdev-navy dark:text-sysdev-gold block">
                Systems Development
              </span>
            </div>
          </button>

          <nav
            className={`${
              viewportMode === 'desktop' ? 'flex' : 'hidden'
            } items-center gap-5 text-xs font-medium text-slate-600 dark:text-zinc-300`}
          >
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Events' },
              { id: 'officers', label: 'Officers' },
              { id: 'newsletter', label: 'Newsletter' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                onContextMenu={(e) => handleContextMenu(e, false, `${item.label} Nav Link`)}
                className={`hover:text-sysdev-navy dark:hover:text-sysdev-gold transition cursor-pointer ${
                  activeNav === item.id
                    ? 'text-sysdev-navy dark:text-sysdev-gold font-semibold'
                    : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 flex-1 max-w-xs justify-end relative">
            <div
              onContextMenu={(e) => handleContextMenu(e, false, 'Workshop Search Input')}
              className="relative w-full text-slate-400 focus-within:text-slate-600"
            >
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search workshops..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 text-xs rounded-lg border border-slate-200 dark:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition"
              />
            </div>

            {/* Bug #2: In Mobile viewport, menu button sits over the search input */}
            <button
              type="button"
              onContextMenu={(e) => {
                if (viewportMode === 'mobile') {
                  handleContextMenu(e, true, 'Mobile Menu Button Overlaps Search Input', 2);
                } else {
                  handleContextMenu(e, false, 'Menu Drawer Button');
                }
              }}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`${
                viewportMode === 'mobile'
                  ? 'block absolute right-8 top-1 z-40'
                  : viewportMode === 'tablet'
                  ? 'block relative'
                  : 'hidden'
              } cursor-pointer p-1.5 bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-700 transition ${
                viewportMode === 'mobile' && isBugDiscovered(2) ? 'bug-discovered' : ''
              }`}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Working navigation drawer for tablet and mobile */}
        {isMobileMenuOpen && viewportMode !== 'desktop' && (
          <div className="max-w-6xl mx-auto mt-3 pt-3 border-t border-slate-200 dark:border-zinc-800 flex flex-col gap-1 text-xs font-medium">
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Events' },
              { id: 'officers', label: 'Officers' },
              { id: 'newsletter', label: 'Newsletter' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left px-3 py-2 rounded-lg text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        ref={aboutRef}
        className={`max-w-6xl w-full mx-auto ${
          viewportMode === 'mobile' ? 'px-4 py-8' : 'px-4 sm:px-8 py-10 sm:py-14'
        } grid gap-8 items-center border-b border-slate-200 dark:border-zinc-800 ${
          viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-12'
        }`}
      >
        <div className={`${viewportMode === 'mobile' ? 'col-span-1' : 'col-span-6'} space-y-4`}>
          <h1
            className={`${
              viewportMode === 'mobile' ? 'text-2xl' : 'text-3xl sm:text-4xl'
            } font-bold text-slate-950 dark:text-white tracking-tight leading-tight`}
          >
            SAMAHAN Department of Systems Development
          </h1>

          <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed max-w-lg">
            The student systems development arm of SAMAHAN at Ateneo de Davao University. We build and maintain web apps for campus life, including the SAMAHAN Portal, Ateneo Fiesta website, SAMAHAN Palaro, At The Get Go, CATeneo, and Codecamp ticketing.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="https://github.com/SAMAHAN-Systems-Development"
              target="_blank"
              rel="noopener noreferrer"
              onContextMenu={(e) => handleContextMenu(e, false, 'GitHub Organization Link')}
              className="px-4 py-2 bg-sysdev-navy hover:bg-sysdev-blue text-white rounded-lg text-xs font-semibold transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>View GitHub Organization</span>
            </a>
          </div>
        </div>

        {/* Bug #6: Low-res narrow photo stretched wide and blurry with object-fill */}
        <div className={`${viewportMode === 'mobile' ? 'col-span-1' : 'col-span-6'}`}>
          <div
            onContextMenu={(e) => handleContextMenu(e, true, 'Stretched Hero Community Photo', 6)}
            className={`relative rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-900 cursor-pointer ${
              isBugDiscovered(6) ? 'bug-discovered' : ''
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=180&h=320&q=30"
              alt="SAMAHAN SysDEV Officers Assembly"
              className="w-full h-44 sm:h-52 object-fill blur-[1.2px]"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent p-3.5">
              <span className="text-[11px] font-medium text-white">
                SAMAHAN SysDEV General Assembly
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 text-center mt-2">
            Annual Codecamp & Student Dev Showcase at Finster Hall
          </p>
        </div>
      </section>

      {/* Featured Workshops */}
      <section
        ref={workshopsRef}
        className={`max-w-6xl w-full mx-auto space-y-5 ${
          viewportMode === 'mobile' ? 'px-4 py-8' : 'px-4 sm:px-8 py-12'
        }`}
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Schedule
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              Featured Workshops
            </h2>
          </div>

          {/* Bug #1: Redirects to LinkedIn instead of an events calendar */}
          <button
            type="button"
            onContextMenu={(e) =>
              handleContextMenu(
                e,
                hasClickedCalendar,
                'Calendar Link Redirects to LinkedIn',
                hasClickedCalendar ? 1 : undefined
              )
            }
            onClick={() => {
              setHasClickedCalendar(true);
              window.open('https://www.linkedin.com', '_blank', 'noopener,noreferrer');
            }}
            className={`text-xs font-semibold text-sysdev-navy dark:text-sysdev-gold hover:underline flex items-center gap-1 cursor-pointer shrink-0 ${
              isBugDiscovered(1) ? 'bug-discovered px-1' : ''
            }`}
          >
            <span>View Full Calendar</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {filteredWorkshops.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-slate-300 dark:border-zinc-700 text-center text-xs text-slate-500 dark:text-zinc-400">
            No workshops matched "{searchQuery}". Clear the search box to see all sessions.
          </div>
        ) : (
          <div
            className={`grid gap-5 ${
              viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {filteredWorkshops.map((workshop) => (
              <div
                key={workshop.id}
                onContextMenu={(e) =>
                  handleContextMenu(
                    e,
                    Boolean(workshop.isClippedBug),
                    workshop.isClippedBug
                      ? 'Clipped Workshop Card Title'
                      : `${workshop.title} Card`,
                    workshop.isClippedBug ? 3 : undefined
                  )
                }
                className={`bg-white dark:bg-zinc-900 rounded-xl p-5 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between ${
                  workshop.isClippedBug ? 'cursor-pointer' : ''
                } ${workshop.isClippedBug && isBugDiscovered(3) ? 'bug-discovered' : ''}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-[11px] font-mono">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{workshop.date}</span>
                  </div>

                  {/* Bug #3: Fixed height clips multi-line title text */}
                  {workshop.isClippedBug ? (
                    <div className="h-7 overflow-hidden">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                        {workshop.title}
                      </h3>
                    </div>
                  ) : (
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                      {workshop.title}
                    </h3>
                  )}

                  <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {workshop.description}
                  </p>
                </div>

                <div className="pt-3.5 mt-4 border-t border-slate-100 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-300">
                  {workshop.location}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Executive Board Grid */}
      <section
        ref={officersRef}
        className="bg-slate-100 dark:bg-zinc-900/50 border-t border-b border-slate-200 dark:border-zinc-800"
      >
        <div
          className={`max-w-6xl w-full mx-auto space-y-6 ${
            viewportMode === 'mobile' ? 'px-4 py-8' : 'px-4 sm:px-8 py-12'
          }`}
        >
          <div className="text-center">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2026-2027 Executive Board
            </h2>
          </div>

          <div
            className={`grid gap-5 ${
              viewportMode === 'mobile'
                ? 'grid-cols-1'
                : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4'
            }`}
          >
            <div
              onContextMenu={(e) => handleContextMenu(e, false, 'Officer Card: Christian Reyes')}
              className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-zinc-800 mx-auto mb-3 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
                  alt="Christian Reyes"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white">
                Christian Reyes
              </h4>
              <span className="text-[11px] text-sysdev-navy dark:text-sysdev-gold font-medium block mt-0.5">
                Director
              </span>
              <span className="text-[10px] text-slate-400 font-mono block">BS CS · 4th Year</span>
            </div>

            <div
              onContextMenu={(e) => handleContextMenu(e, false, 'Officer Card: Samantha Tan')}
              className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-zinc-800 mx-auto mb-3 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
                  alt="Samantha Tan"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white">Samantha Tan</h4>
              <span className="text-[11px] text-sysdev-navy dark:text-sysdev-gold font-medium block mt-0.5">
                Deputy Director for Frontend
              </span>
              <span className="text-[10px] text-slate-400 font-mono block">BS CS · 3rd Year</span>
            </div>

            {/* Bug #4: Third officer card spills over the fourth card on desktop/tablet */}
            <div
              onContextMenu={(e) => {
                if (viewportMode !== 'mobile') {
                  handleContextMenu(e, true, 'Officer Card Overlaps Adjacent Column', 4);
                } else {
                  handleContextMenu(e, false, 'Officer Card: Gabriel Lim');
                }
              }}
              className={`bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-center relative z-20 ${
                viewportMode === 'mobile' ? '' : 'w-[120%] -mr-[20%] cursor-pointer'
              } ${viewportMode !== 'mobile' && isBugDiscovered(4) ? 'bug-discovered' : ''}`}
            >
              <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-zinc-800 mx-auto mb-3 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                  alt="Gabriel Lim"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white">Gabriel Lim</h4>
              <span className="text-[11px] text-sysdev-navy dark:text-sysdev-gold font-medium block mt-0.5">
                Deputy Director for Backend
              </span>
              <span className="text-[10px] text-slate-400 font-mono block">BS IS · 4th Year</span>
            </div>

            <div
              onContextMenu={(e) => handleContextMenu(e, false, 'Officer Card: Bea Gonzaga')}
              className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-center relative z-10"
            >
              <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-zinc-800 mx-auto mb-3 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
                  alt="Bea Gonzaga"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white">Bea Gonzaga</h4>
              <span className="text-[11px] text-sysdev-navy dark:text-sysdev-gold font-medium block mt-0.5">
                Deputy Director for QA & UI/UX
              </span>
              <span className="text-[10px] text-slate-400 font-mono block">BS IT · 3rd Year</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer & Newsletter */}
      <footer
        ref={footerRef}
        className={`bg-slate-900 text-slate-400 border-t border-slate-800 mt-auto text-xs relative z-10 ${
          viewportMode === 'mobile' ? 'px-4 py-8' : 'px-4 sm:px-8 py-10'
        }`}
      >
        <div
          className={`max-w-6xl mx-auto grid gap-8 items-start ${
            viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'
          }`}
        >
          <div className={`${viewportMode === 'mobile' ? 'col-span-1' : 'col-span-5'} space-y-3`}>
            <h4 className="font-bold text-sm text-white tracking-wide">
              SAMAHAN Systems Development
            </h4>
            <p className="leading-relaxed text-slate-400">
              Official systems development department of SAMAHAN at Ateneo de Davao University, building web platforms and tools for the student body.
            </p>
            <p className="text-[11px] text-slate-500 pt-1">
              © 2026 SAMAHAN SysDEV · Ateneo de Davao University
            </p>
          </div>

          {/* Bug #5: Newsletter accepts valid non-@addu.edu.ph emails */}
          <div
            className={`${
              viewportMode === 'mobile' ? 'col-span-1' : 'col-span-7'
            } bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h5 className="font-semibold text-sm text-white">Newsletter</h5>
              <span className="text-[11px] text-slate-500">Monthly updates</span>
            </div>
            <p className="text-xs text-slate-400">
              Get workshop schedules and release notes sent to your AdDU email.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1"
            >
              <div
                className="flex-1 relative"
                onContextMenu={(e) => {
                  const isInvalidEmail =
                    newsletterStatus !== '' &&
                    !newsletterEmail.trim().toLowerCase().endsWith('@addu.edu.ph');
                  handleContextMenu(
                    e,
                    isInvalidEmail,
                    'Newsletter Accepts Non-AdDU Email',
                    isInvalidEmail ? 5 : undefined
                  );
                }}
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setNewsletterStatus('');
                    setNewsletterError('');
                  }}
                  placeholder="Enter your @addu.edu.ph email"
                  className={`w-full px-3 py-2 rounded-lg bg-slate-900 text-white border border-slate-700 text-xs focus:outline-none focus:border-sysdev-gold transition ${
                    isBugDiscovered(5) ? 'bug-discovered' : ''
                  }`}
                />
              </div>
              <button
                type="submit"
                onContextMenu={(e) => handleContextMenu(e, false, 'Subscribe Button')}
                className="px-4 py-2 bg-sysdev-gold hover:bg-sysdev-goldHover text-sysdev-dark font-semibold rounded-lg transition shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            {newsletterError && (
              <p className="text-rose-400 text-xs font-medium mt-1">{newsletterError}</p>
            )}
            {newsletterStatus && (
              <p
                onContextMenu={(e) => {
                  const isInvalidEmail =
                    newsletterStatus !== '' &&
                    !newsletterEmail.trim().toLowerCase().endsWith('@addu.edu.ph');
                  handleContextMenu(
                    e,
                    isInvalidEmail,
                    'Newsletter Accepts Non-AdDU Email',
                    isInvalidEmail ? 5 : undefined
                  );
                }}
                className={`text-emerald-400 text-xs font-medium mt-1 cursor-pointer w-max ${
                  isBugDiscovered(5) ? 'bug-discovered px-1' : ''
                }`}
              >
                {newsletterStatus}
              </p>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
