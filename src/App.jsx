import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessageSquare,
  Phone,
  Server,
  Wrench,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
} from './data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const TECH_MARQUEE = [
  'React.js',
  'TypeScript',
  'JavaScript (ES6+)',
  'Redux Toolkit',
  'Tailwind CSS',
  'Vite',
  'Oracle Forms & Reports',
  'Oracle 19c',
  'SQL',
  'PostgreSQL (Neon)',
  'Node.js',
  'Express',
  'Prisma',
  'REST APIs',
  'Cloudflare Pages',
  'Netlify',
  'Render',
];

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.762-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ index, label, title, description }) {
  return (
    <Reveal className="max-w-2xl mb-12 sm:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono-label text-[11px] font-medium text-indigo-400">
          {index}
        </span>
        <span
          className="h-px w-8 bg-gradient-to-r from-indigo-500/60 to-transparent"
          aria-hidden="true"
        />
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">
          {label}
        </span>
      </div>
      <h2 className="text-3xl sm:text-[36px] font-bold tracking-[-0.025em] text-white mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}

function SkillBadgeIcon({ type }) {
  if (type === 'code') {
    return (
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
        <Code2 size={18} />
      </div>
    );
  }
  if (type === 'database') {
    return (
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
        <Database size={18} />
      </div>
    );
  }
  return (
    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
      <Wrench size={18} />
    </div>
  );
}

function ProjectCard({ project, onOpenPreview }) {
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const currentShot = project.screenshots[activeShotIdx];
  const hasMultipleShots = project.screenshots.length > 1;

  return (
    <SpotlightCard className="group h-full rounded-2xl bg-[#0f111a]/85 backdrop-blur-sm border border-white/[0.08] hover:border-indigo-400/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/20 hover:shadow-indigo-950/30">
      <div>
        {/* Browser Frame Screenshot Container */}
        <div className="border-b border-white/[0.07] bg-[#0a0c12]">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/[0.06]">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-rose-500/45 group-hover:bg-rose-500/75 transition-colors" />
                <span className="h-2 w-2 rounded-full bg-amber-400/45 group-hover:bg-amber-400/75 transition-colors" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/45 group-hover:bg-emerald-400/75 transition-colors" />
              </div>
              <span className="font-mono-label text-[10px] text-zinc-500 truncate ml-1">
                {project.displayUrl}
              </span>
            </div>

            {hasMultipleShots ? (
              <div
                className="flex items-center gap-1 rounded-md bg-white/[0.04] p-0.5 border border-white/[0.07] shrink-0"
                role="tablist"
                aria-label={`${project.title} screenshots`}
              >
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={activeShotIdx === idx}
                    onClick={() => setActiveShotIdx(idx)}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all duration-200 ${
                      activeShotIdx === idx
                        ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/30'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {shot.label}
                  </button>
                ))}
              </div>
            ) : (
              <span className="font-mono-label text-[10px] text-zinc-500 shrink-0">
                live ui
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenPreview(currentShot)}
            className="relative block w-full aspect-[16/10] overflow-hidden bg-zinc-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70"
            aria-label={`View larger screenshot of ${currentShot.caption}`}
          >
            <img
              key={currentShot.src}
              src={currentShot.src}
              alt={currentShot.alt}
              loading="lazy"
              className="fade-switch h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0f111a]/80 via-[#0f111a]/15 to-transparent" />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/85 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-zinc-200 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <Maximize2 size={11} />
              Enlarge
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-label text-[11px] font-medium text-indigo-400">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
              <Server size={12} className="text-sky-400/80" />
              {project.hosting}
            </span>
          </div>

          <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.02em] text-white mb-1.5">
            {project.title}
          </h3>
          <p className="text-xs text-zinc-500 mb-5">{project.subtitle}</p>

          <ul className="space-y-2.5">
            {project.points.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-zinc-300/90 leading-relaxed"
              >
                <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-indigo-400/85 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer: Stack & Links */}
      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-5 border-t border-white/[0.06] bg-white/[0.015]">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.07] hover:border-indigo-400/30 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.links.map((link) => {
            const isGitHub = link.label.toLowerCase() === 'github';
            return (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                  link.primary
                    ? 'btn-shimmer bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] text-zinc-200 border border-white/[0.12] hover:border-white/[0.25]'
                }`}
              >
                {isGitHub && <GitHubIcon className="w-3.5 h-3.5" />}
                {link.label}
                <ArrowUpRight size={13} />
              </a>
            );
          })}
        </div>
      </div>
    </SpotlightCard>
  );
}

function ImageLightbox({ shot, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption}
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-5xl rounded-2xl border border-white/[0.14] bg-[#0f111a] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-white/[0.08]">
          <p className="text-xs sm:text-sm font-medium text-zinc-200 truncate">
            {shot.caption}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
            aria-label="Close preview"
          >
            <X size={18} />
          </button>
        </div>
        <div className="bg-[#08090f] p-2 sm:p-3">
          <img
            src={shot.src}
            alt={shot.alt}
            className="w-full max-h-[76vh] object-contain rounded-lg mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('experience');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [previewShot, setPreviewShot] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = item.id;
          }
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#08090f] text-zinc-100">
      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-300 pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08090f]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="text-base font-semibold tracking-tight flex items-center gap-2.5 text-zinc-100 hover:text-white transition-colors"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-500 text-white text-xs font-bold shadow-md shadow-indigo-500/25">
              N
            </span>
            <span>
              {PERSONAL_INFO.brand}
              <span className="text-indigo-400">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 text-[13px] font-medium">
            {NAV_ITEMS.filter(
              (item) => PERSONAL_INFO.resumeUrl || item.id !== 'contact',
            ).map((item) => {
              const isActive = scrolled && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/[0.07]'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-[1px] h-[1.5px] rounded-full bg-gradient-to-r from-indigo-400 to-sky-400" />
                  )}
                </button>
              );
            })}

            <div className="ml-3 pl-3 border-l border-white/[0.08]">
              {PERSONAL_INFO.resumeUrl ? (
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Niskarsh_Mani_Pandey_Resume.pdf"
                  className="btn-shimmer inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-md shadow-indigo-600/20"
                >
                  <FileText size={13} />
                  Download Resume
                </a>
              ) : (
                <button
                  onClick={() => scrollTo('contact')}
                  className="btn-shimmer px-3.5 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-md shadow-indigo-600/20"
                >
                  Contact
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0c0e16]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 pt-2 pb-5 flex flex-col gap-1 text-sm font-medium">
            {NAV_ITEMS.filter(
              (item) => PERSONAL_INFO.resumeUrl || item.id !== 'contact',
            ).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left text-zinc-300 hover:text-white hover:bg-white/[0.06] px-3 py-2.5 rounded-lg transition-colors"
              >
                {item.label}
              </button>
            ))}
            {PERSONAL_INFO.resumeUrl ? (
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Niskarsh_Mani_Pandey_Resume.pdf"
                className="mt-2 w-full py-2.5 text-center text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white inline-flex items-center justify-center gap-1.5"
              >
                <FileText size={14} />
                Download Resume
              </a>
            ) : (
              <button
                onClick={() => scrollTo('contact')}
                className="mt-2 w-full py-2.5 text-center text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                Contact
              </button>
            )}
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden">
          {/* Architectural Grid */}
          <div className="absolute inset-0 bg-hero-grid pointer-events-none" />

          {/* Ambient drifting aurora orbs (subtle depth, never loud) */}
          <div
            className="aurora-orb-1 pointer-events-none absolute -top-24 left-1/2 -translate-x-2/3 h-[420px] w-[520px] rounded-full bg-indigo-600/20 blur-[110px]"
            aria-hidden="true"
          />
          <div
            className="aurora-orb-2 pointer-events-none absolute top-10 left-1/2 -translate-x-1/4 h-[340px] w-[420px] rounded-full bg-sky-500/12 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <div className="hero-enter inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md text-zinc-200 text-xs font-medium mb-7 shadow-lg shadow-black/20">
              <span className="relative flex h-2 w-2">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{PERSONAL_INFO.role}</span>
              <span className="text-zinc-600">·</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <MapPin size={12} className="text-indigo-400" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <h1 className="hero-enter hero-delay-1 text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-[-0.035em] max-w-4xl leading-[1.08] mb-5">
              <span className="text-hero-gradient">{PERSONAL_INFO.name}</span>
            </h1>

            <p className="hero-enter hero-delay-2 text-lg sm:text-xl font-medium tracking-[-0.015em] text-indigo-300 max-w-2xl mb-5">
              Enterprise web applications &amp; database-driven interfaces.
            </p>

            <p className="hero-enter hero-delay-3 text-zinc-400 text-sm sm:text-[15px] max-w-2xl mb-9 leading-[1.75]">
              {PERSONAL_INFO.summary}
            </p>

            {/* Primary CTAs */}
            <div className="hero-enter hero-delay-4 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-8">
              <button
                onClick={() => scrollTo('projects')}
                className="btn-shimmer w-full sm:w-auto px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-indigo-600/25 group"
              >
                Explore Projects
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
              <button
                onClick={() => scrollTo('experience')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-100 border border-white/[0.12] hover:border-indigo-400/40 font-medium text-sm transition-all duration-200"
              >
                Work Experience
              </button>
            </div>

            {/* Social Links */}
            <div className="hero-enter hero-delay-4 flex items-center gap-5 text-xs font-medium text-zinc-400 mb-14">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
              <span className="h-3 w-px bg-white/[0.12]" aria-hidden="true" />
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <span className="h-3 w-px bg-white/[0.12]" aria-hidden="true" />
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail size={14} />
                Email
              </a>
              {PERSONAL_INFO.resumeUrl && (
                <>
                  <span className="h-3 w-px bg-white/[0.12]" aria-hidden="true" />
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download="Niskarsh_Mani_Pandey_Resume.pdf"
                    className="inline-flex items-center gap-1.5 text-indigo-300 hover:text-indigo-200 transition-colors"
                  >
                    <FileText size={14} />
                    Download Resume
                  </a>
                </>
              )}
            </div>

            {/* Highlights Strip */}
            <SpotlightCard className="hero-enter hero-delay-5 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-[#0f111a]/75 backdrop-blur-md shadow-xl shadow-black/25">
              {PERSONAL_INFO.highlights.map((item) => (
                <div key={item.label} className="px-5 py-5 text-center">
                  <div className="text-base sm:text-lg font-semibold tracking-tight text-white">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{item.label}</div>
                </div>
              ))}
            </SpotlightCard>
          </div>

          {/* Subtle Continuous Tech Marquee */}
          <div className="hero-enter hero-delay-6 mt-14 border-y border-white/[0.06] bg-white/[0.012] py-3.5 marquee-wrapper marquee-mask">
            <div className="marquee-track items-center gap-8 text-xs font-mono-label text-zinc-400">
              {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  aria-hidden={idx >= TECH_MARQUEE.length}
                  className="inline-flex items-center gap-8 whitespace-nowrap hover:text-zinc-200 transition-colors"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-indigo-500/60" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="scroll-mt-20 py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              index="01"
              label="Experience"
              title="Professional Experience"
              description="Contributing to production government accounting, HRMS, and enterprise database systems."
            />

            <div className="space-y-8">
              {EXPERIENCE.map((exp) => (
                <Reveal key={exp.company}>
                  <SpotlightCard className="rounded-2xl border border-white/[0.08] hover:border-indigo-400/25 bg-[#0f111a]/80 backdrop-blur-sm p-6 sm:p-8 transition-colors duration-300 shadow-lg shadow-black/20">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 mb-7 border-b border-white/[0.07]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white flex items-center gap-2.5">
                            <Building2 size={19} className="text-indigo-400 shrink-0" />
                            {exp.company}
                          </h3>
                          {exp.badge && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              {exp.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-indigo-300 font-medium">
                          {exp.role}
                          <span className="text-zinc-600 mx-2">·</span>
                          <span className="text-zinc-400 font-normal inline-flex items-center gap-1">
                            <MapPin size={13} className="text-zinc-500" />
                            {exp.location}
                          </span>
                        </p>
                      </div>

                      <div className="font-mono-label inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-200 shrink-0">
                        <Calendar size={12} className="text-indigo-400" />
                        {exp.period}
                      </div>
                    </div>

                    {/* Modules Timeline */}
                    <div className="relative pl-5 sm:pl-6 border-l border-indigo-500/30 space-y-5">
                      {exp.modules.map((mod) => (
                        <div key={mod.title} className="relative group/mod">
                          <span className="absolute -left-[24.5px] sm:-left-[28.5px] top-6 h-2 w-2 rounded-full bg-indigo-400 ring-4 ring-[#0f111a] group-hover/mod:scale-125 group-hover/mod:bg-sky-400 transition-all duration-200" />
                          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.035] hover:border-indigo-400/25 p-5 transition-all duration-200">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                              <h4 className="text-base sm:text-[17px] font-semibold tracking-[-0.015em] text-zinc-100">
                                {mod.title}
                              </h4>
                              <span className="font-mono-label text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                                {mod.tag}
                              </span>
                            </div>

                            <ul className="space-y-2 mb-4">
                              {mod.points.map((point, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-2.5 text-sm text-zinc-300/90 leading-relaxed"
                                >
                                  <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-sky-400/80 shrink-0" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-1.5">
                              {mod.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="scroll-mt-20 py-20 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              index="02"
              label="Portfolio"
              title="Featured Projects"
              description="Deployed applications built with React, TypeScript, Redux Toolkit, Node.js, and PostgreSQL. Click any preview to enlarge."
            />

            <div className="grid lg:grid-cols-2 gap-7">
              {PROJECTS.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 110} className="h-full">
                  <ProjectCard
                    project={project}
                    onOpenPreview={setPreviewShot}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="scroll-mt-20 py-20 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              index="03"
              label="Skills"
              title="Technical Stack"
              description="Core frontend technologies, enterprise databases, and deployment platforms used in daily engineering work."
            />

            <div className="grid md:grid-cols-3 gap-6">
              {SKILL_GROUPS.map((group, idx) => (
                <Reveal key={group.title} delay={idx * 90}>
                  <SpotlightCard className="h-full rounded-2xl border border-white/[0.08] bg-[#0f111a]/80 hover:border-indigo-400/30 hover:-translate-y-0.5 p-6 transition-all duration-300 shadow-lg shadow-black/20">
                    <div className="mb-5">
                      <SkillBadgeIcon type={group.icon} />
                    </div>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-white mb-1.5">
                      {group.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
                      {group.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-zinc-200 hover:border-indigo-400/40 hover:bg-indigo-500/10 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Achievement Section */}
        <section
          id="education"
          className="scroll-mt-20 py-20 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              index="04"
              label="Education"
              title="Education & Achievement"
            />

            <div className="grid md:grid-cols-2 gap-6">
              {EDUCATION.map((edu) => (
                <Reveal key={edu.institution}>
                  <SpotlightCard className="h-full rounded-2xl border border-white/[0.08] bg-[#0f111a]/80 hover:border-indigo-400/30 hover:-translate-y-0.5 p-6 sm:p-7 transition-all duration-300 shadow-lg shadow-black/20">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                        <GraduationCap size={20} />
                      </div>
                      <span className="font-mono-label px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-300">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-white mb-2">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {edu.degree}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}

              {ACHIEVEMENTS.map((ach) => (
                <Reveal key={ach.title} delay={100}>
                  <SpotlightCard className="h-full rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-500/[0.05] via-[#0f111a]/90 to-[#0f111a] hover:border-amber-400/40 hover:-translate-y-0.5 p-6 sm:p-7 transition-all duration-300 shadow-lg shadow-black/20">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400">
                        <Award size={20} />
                      </div>
                      <span className="font-mono-label px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-300">
                        First Prize
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-white mb-2">
                      {ach.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {ach.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="scroll-mt-20 py-20 sm:py-24 border-t border-white/[0.06]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SpotlightCard className="relative rounded-3xl border border-white/[0.1] bg-[#0f111a]/90 p-8 sm:p-12 text-center overflow-hidden shadow-2xl shadow-black/30">
                <div
                  data-spotlight-bg
                  className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-[440px] rounded-full bg-indigo-600/20 blur-[90px]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="font-mono-label inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400 mb-4">
                    <span className="text-indigo-400">05</span>
                    <span className="h-px w-6 bg-indigo-500/50" aria-hidden="true" />
                    Contact
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-4">
                    Let&apos;s connect &amp; build something solid.
                  </h2>
                  <p className="text-zinc-400 text-sm sm:text-[15px] max-w-lg mx-auto mb-8 leading-relaxed">
                    Open to Frontend Developer roles and engineering collaborations. Reach out directly via email, phone, or LinkedIn.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="btn-shimmer w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-600/25"
                    >
                      <Mail size={16} />
                      Send an Email
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.24] text-zinc-100 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={15} className="text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={15} />
                          Copy Email
                        </>
                      )}
                    </button>
                    <a
                      href={`https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=Hi%20Niskarsh%2C%20I%20came%20across%20your%20portfolio.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-600/20"
                    >
                      <MessageSquare size={15} />
                      WhatsApp
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-zinc-400 pt-6 border-t border-white/[0.08]">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Mail size={14} className="text-indigo-400" />
                      {PERSONAL_INFO.email}
                    </a>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Phone size={14} className="text-indigo-400" />
                      {PERSONAL_INFO.phone}
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} className="text-indigo-400" />
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/[0.06] text-xs text-zinc-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {CURRENT_YEAR} {PERSONAL_INFO.name}
          </div>
          <div className="flex items-center gap-5 text-zinc-400">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <button
              onClick={() => scrollTo('top')}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              Top
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </footer>

      {/* Screenshot Lightbox */}
      {previewShot && (
        <ImageLightbox
          shot={previewShot}
          onClose={() => setPreviewShot(null)}
        />
      )}
    </div>
  );
}
