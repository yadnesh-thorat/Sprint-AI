import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SpotlightPill, Magnet, ShinyText } from '../components/ReactBits';
import {
  FileText,
  Layers,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Kanban,
  SlidersHorizontal,
  ChevronDown,
  Clock,
  FileUp,
  Search,
  AlertCircle,
  X as CloseIcon,
} from 'lucide-react';
import logo from '../assets/logo.png';

const TRUST_ITEMS = [
  'PDF, TXT & Markdown specs',
  'Client-side parsing',
  'Drag-and-drop Kanban',
  'Role-balanced sprints',
  'Private workspaces',
];

const PAIN_POINTS = [
  {
    icon: AlertCircle,
    title: 'Long specs sit unread',
    desc: 'PRDs and SRS PDFs get buried in drives while teams rewrite tickets manually during planning calls.',
  },
  {
    icon: Users,
    title: 'Uneven squad workload',
    desc: 'Frontend, backend, and QA tasks pile up on one person while others finish early with no visibility.',
  },
  {
    icon: Clock,
    title: 'Hours spent splitting work',
    desc: 'Turning a single feature section into epics, stories, subtasks, and estimates takes half a sprint.',
  },
];

const FEATURES = [
  {
    icon: FileUp,
    title: 'PDF & spec parsing',
    desc: 'Extract clean headings, lists, and requirements directly from multi-page PDFs before ingestion.',
  },
  {
    icon: Layers,
    title: 'Structured backlog hierarchy',
    desc: 'Organize every project into clear epics, user stories, tasks, and checklists automatically.',
  },
  {
    icon: Users,
    title: 'Role-balanced assignment',
    desc: 'Distribute work across FE, BE, and QA engineers based on matching skills and capacity.',
  },
  {
    icon: Kanban,
    title: 'Interactive sprint board',
    desc: 'Move tickets across TO DO, IN PROGRESS, IN REVIEW, and DONE with instant drag and drop.',
  },
  {
    icon: Search,
    title: 'Fast filters & URL sync',
    desc: 'Filter by role or search with /. Shared board links preserve your exact filtered view.',
  },
  {
    icon: ShieldCheck,
    title: 'Private workspace access',
    desc: 'Every workspace keeps its own projects, specs, and team roster isolated from other accounts.',
  },
];

const WORKFLOW_STEPS = [
  {
    title: 'Upload your specification',
    desc: 'Drop a PDF, TXT, or Markdown PRD—or pick a built-in sample spec to explore right away.',
  },
  {
    title: 'Generate structured backlog',
    desc: 'SprintX breaks requirements into epics, stories, and tasks with points and role tags.',
  },
  {
    title: 'Assign & ship the sprint',
    desc: 'Track progress on your Kanban board, update subtasks, and share read-only views with stakeholders.',
  },
];

const BENEFITS = [
  {
    title: 'Faster planning',
    desc: 'Go from raw specification document to a ready sprint board in minutes instead of hours.',
  },
  {
    title: 'Balanced capacity',
    desc: 'Spot bottlenecks across roles early before deadlines slip mid-sprint.',
  },
  {
    title: 'Consistent format',
    desc: 'Every story and task follows the same clean structure, making handoffs straightforward.',
  },
  {
    title: 'Zero setup friction',
    desc: 'Open the live interactive demo instantly without a password or sign up in under a minute.',
  },
];

const FAQS = [
  {
    q: 'Can I try SprintX without creating an account?',
    a: 'Yes. Click Try Demo anywhere on the page to open an interactive sandbox board immediately—no password required.',
  },
  {
    q: 'What document formats are supported?',
    a: 'You can upload PDF, TXT, and Markdown specification files, or paste raw requirement text directly into the importer.',
  },
  {
    q: 'Is my workspace data kept private?',
    a: 'Yes. Each account operates inside its own isolated workspace so projects, specs, and team rosters stay private to your team.',
  },
  {
    q: 'How does role balancing work?',
    a: 'Tasks are tagged by role (such as FE, BE, and QA) and can be assigned to matching members in your team roster.',
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { loginDemo } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('board');
  const [legalModal, setLegalModal] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDirectDemo = () => {
    loginDemo();
    setMobileMenuOpen(false);
    navigate('/board');
  };

  return (
    <div className="min-h-screen ambient-canvas text-[#172B4D] font-sans antialiased selection:bg-blue-100 selection:text-blue-900">

      {/* 01. NAVBAR — Full-width at top, morphs into floating glass pill on scroll */}
      <div
        className={`sticky z-50 transition-all duration-300 ease-out pointer-events-none ${
          isScrolled ? 'top-4 px-4 sm:px-6' : 'top-0 px-0'
        }`}
      >
        <SpotlightPill
          className={`pointer-events-auto mx-auto transition-all duration-300 ease-out ${
            isScrolled
              ? 'max-w-5xl rounded-full glass-panel'
              : 'max-w-full rounded-none bg-white/80 backdrop-blur-md border-b border-slate-200/70'
          }`}
          spotlightColor={isScrolled ? 'rgba(0, 82, 204, 0.14)' : 'rgba(0, 82, 204, 0)'}
        >
          <header
            className={`mx-auto h-16 flex items-center justify-between gap-4 transition-all duration-300 ${
              isScrolled ? 'px-4 sm:px-6 max-w-full' : 'px-4 sm:px-6 lg:px-8 max-w-7xl'
            }`}
          >
            <Link to="/" className="flex items-center gap-2 text-[#0052CC] font-bold text-title shrink-0">
              <img src={logo} className="h-8 w-8 object-contain" alt="SprintX Logo" />
              <span className="text-[#172B4D] font-bold text-title">SprintX</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-body font-medium text-[#5E6C84]">
              <a href="#showcase" className="hover:text-[#0052CC] transition-colors">Product</a>
              <a href="#features" className="hover:text-[#0052CC] transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-[#0052CC] transition-colors">How It Works</a>
              <a href="#faq" className="hover:text-[#0052CC] transition-colors">FAQ</a>
            </nav>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDirectDemo}
                className="inline-flex items-center justify-center px-4 py-2 text-body font-semibold rounded-full bg-white/80 hover:bg-white text-[#0052CC] border border-[#0052CC]/25 transition-colors cursor-pointer"
                title="Open live interactive demo without a password"
              >
                <ShinyText>Try Demo</ShinyText>
              </button>
              <Link
                to="/login"
                className="text-body font-medium text-[#42526E] hover:text-[#172B4D] px-3 py-2 rounded-full transition-colors"
              >
                Login
              </Link>
              <Magnet strength={0.18}>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-4 py-2 text-body font-semibold rounded-full bg-[#0052CC] hover:bg-[#0747A6] active:bg-[#00388B] text-white shadow-xs transition-colors"
                >
                  Get Started
                </Link>
              </Magnet>
            </div>

            <div className="sm:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={handleDirectDemo}
                className="px-3 py-1.5 rounded-full text-meta font-semibold bg-[#0052CC]/10 text-[#0052CC] border border-[#0052CC]/25 cursor-pointer"
              >
                Demo
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="px-3 py-1.5 rounded-full text-meta font-semibold text-[#5E6C84] bg-white/80 hover:bg-white border border-slate-200 cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? 'Close' : 'Menu'}
              </button>
            </div>
          </header>
        </SpotlightPill>

        {mobileMenuOpen && (
          <div className="pointer-events-auto sm:hidden max-w-5xl mx-auto mt-2 rounded-2xl glass-panel px-4 py-4 space-y-2">
            {[
              ['#showcase', 'Product'],
              ['#features', 'Features'],
              ['#how-it-works', 'How It Works'],
              ['#faq', 'FAQ'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg text-body font-medium text-[#172B4D] hover:bg-black/5"
              >
                {label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-200/70 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDirectDemo}
                className="w-full text-center py-2 rounded-full text-body font-semibold bg-white text-[#0052CC] border border-[#0052CC]/30 cursor-pointer"
              >
                Try Live Demo
              </button>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 rounded-full text-body font-medium text-[#42526E] border border-[#DFE1E6] hover:bg-slate-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 rounded-full text-body font-semibold bg-[#0052CC] text-white hover:bg-[#0747A6]"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* 02. HERO SECTION */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center ambient-glow">
          <h1 className="text-display font-bold text-[#172B4D] max-w-3xl mx-auto">
            Turn Software Specifications into Structured Agile Sprints
          </h1>
          <p className="mt-4 text-body text-[#5E6C84] max-w-2xl mx-auto">
            Upload PRDs or SRS documents. SprintX organizes features into epics, user stories, and role-balanced tasks on a clean Kanban board.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0052CC] hover:bg-[#0747A6] text-white text-body font-semibold shadow-xs transition-colors"
            >
              <span>Get Started Free</span>
              <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={handleDirectDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full glass-card text-[#172B4D] hover:text-[#0052CC] text-body font-semibold transition-colors cursor-pointer"
            >
              <span>Watch Live Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* 03. TRUST / BUILT-IN CAPABILITIES (Genuine facts only) */}
      <section className="border-y border-slate-200/70 bg-white/50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-meta font-semibold text-[#5E6C84]">
          {TRUST_ITEMS.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[#0052CC]" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 04. PROBLEM WE SOLVE */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-8">
            <h2 className="text-title font-bold text-[#172B4D]">
              Why sprint planning slows teams down
            </h2>
            <p className="text-body text-[#5E6C84] mt-2">
              Most teams still copy requirements from PDFs into tickets by hand before every sprint.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PAIN_POINTS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card rounded-xl p-6">
                <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                  <Icon size={16} />
                </span>
                <h3 className="text-body font-semibold text-[#172B4D]">{title}</h3>
                <p className="text-meta text-[#5E6C84] mt-2 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. KEY FEATURES */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-8">
            <h2 className="text-title font-bold text-[#172B4D]">
              Everything needed to run a sprint
            </h2>
            <p className="text-body text-[#5E6C84] mt-2">
              Focused tools for turning written requirements into balanced engineering work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card rounded-xl p-6">
                <span className="w-8 h-8 rounded-lg bg-[#DEEBFF] text-[#0052CC] flex items-center justify-center mb-4">
                  <Icon size={16} />
                </span>
                <h3 className="text-body font-semibold text-[#172B4D]">{title}</h3>
                <p className="text-meta text-[#5E6C84] mt-2 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. HOW IT WORKS */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-8">
            <h2 className="text-title font-bold text-[#172B4D]">
              How SprintX works
            </h2>
            <p className="text-body text-[#5E6C84] mt-2">
              Three steps from raw requirement doc to active sprint board.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div key={step.title} className="glass-card rounded-xl p-6">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0052CC] text-white text-meta font-semibold mb-4">
                  {idx + 1}
                </span>
                <h3 className="text-body font-semibold text-[#172B4D]">{step.title}</h3>
                <p className="text-meta text-[#5E6C84] mt-2 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. PRODUCT SHOWCASE */}
      <section id="showcase" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-title font-bold text-[#172B4D]">
                See the workspace in action
              </h2>
              <p className="text-body text-[#5E6C84] mt-1">
                Switch between the sprint board and spec parser preview, or open the live demo.
              </p>
            </div>
            <div className="inline-flex p-1 rounded-lg bg-slate-200/70 border border-slate-200 self-start">
              <button
                type="button"
                onClick={() => setActiveTab('board')}
                className={`px-4 py-1.5 rounded-md text-meta font-semibold transition-colors cursor-pointer ${
                  activeTab === 'board' ? 'bg-white text-[#0052CC] shadow-xs' : 'text-[#5E6C84]'
                }`}
              >
                Sprint Board
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('parser')}
                className={`px-4 py-1.5 rounded-md text-meta font-semibold transition-colors cursor-pointer ${
                  activeTab === 'parser' ? 'bg-white text-[#0052CC] shadow-xs' : 'text-[#5E6C84]'
                }`}
              >
                Spec Parser
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-4 sm:p-6">
            {activeTab === 'board' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'TO DO', dot: 'bg-[#5E6C84]', items: ['Webhook failure recovery', 'Workspace rate limits'] },
                  { label: 'IN PROGRESS', dot: 'bg-[#0052CC]', items: ['Responsive checkout form', 'Merchant audit log table'] },
                  { label: 'IN REVIEW', dot: 'bg-[#FFAB00]', items: ['Idempotent payment API'] },
                  { label: 'DONE', dot: 'bg-[#36B37E]', items: ['Receipt PDF export'] },
                ].map((col) => (
                  <div key={col.label} className="rounded-xl bg-white/55 border border-white/80 p-3 space-y-2">
                    <div className="flex items-center justify-between text-meta font-semibold text-[#172B4D] px-1">
                      <span className="inline-flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                        {col.label}
                      </span>
                      <span className="text-[#5E6C84]">{col.items.length}</span>
                    </div>
                    {col.items.map((item) => (
                      <div key={item} className="glass-card rounded-lg p-3 text-body font-medium text-[#172B4D]">
                        {item}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/75 border border-slate-200/80 p-4">
                  <div className="inline-flex items-center gap-2 text-meta font-semibold text-[#5E6C84] mb-2">
                    <FileText size={14} className="text-[#0052CC]" />
                    <span>Input Specification</span>
                  </div>
                  <p className="text-meta text-[#42526E] leading-relaxed font-mono">
                    # Checkout Flow{'\n'}
                    - Support card and UPI payments{'\n'}
                    - Retry safely with idempotency keys{'\n'}
                    - Export GST receipt PDFs
                  </p>
                </div>
                <div className="rounded-xl bg-white/75 border border-slate-200/80 p-4 space-y-2">
                  <div className="inline-flex items-center gap-2 text-meta font-semibold text-[#5E6C84] mb-2">
                    <SlidersHorizontal size={14} className="text-[#0052CC]" />
                    <span>Generated Backlog</span>
                  </div>
                  {['Build responsive checkout form (FE)', 'Add idempotent payment API (BE)', 'Verify webhook recovery (QA)'].map((row) => (
                    <div key={row} className="px-3 py-2 rounded-lg bg-[#F4F6FA] border border-slate-200/70 text-meta font-medium text-[#172B4D]">
                      {row}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleDirectDemo}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0052CC] hover:bg-[#0747A6] text-white text-meta font-semibold transition-colors cursor-pointer"
              >
                <span>Open Interactive Demo</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 08. BENEFITS / WHY CHOOSE US */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-8">
            <h2 className="text-title font-bold text-[#172B4D]">
              Why teams choose SprintX
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BENEFITS.map((item) => (
              <div key={item.title} className="glass-card rounded-xl p-6">
                <h3 className="text-body font-semibold text-[#172B4D]">{item.title}</h3>
                <p className="text-meta text-[#5E6C84] mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. FAQ */}
      <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-title font-bold text-[#172B4D] mb-6">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q} className="glass-card rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-body font-semibold text-[#172B4D]">{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#5E6C84] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-meta text-[#5E6C84] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto glass-panel rounded-2xl p-8 sm:p-12 text-center ambient-glow">
          <h2 className="text-display font-bold text-[#172B4D]">
            Ready to plan your next sprint?
          </h2>
          <p className="text-body text-[#5E6C84] mt-3 max-w-xl mx-auto">
            Create a free workspace or explore the interactive demo board right now.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0052CC] hover:bg-[#0747A6] text-white text-body font-semibold transition-colors"
            >
              <span>Get Started Free</span>
              <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={handleDirectDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/80 hover:bg-white text-[#172B4D] border border-slate-200 text-body font-semibold transition-colors cursor-pointer"
            >
              Try Demo
            </button>
          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="border-t border-slate-200/70 bg-white/60 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} className="h-7 w-7 object-contain" alt="SprintX Logo" />
              <span className="font-bold text-title text-[#172B4D]">SprintX</span>
            </Link>
            <p className="text-meta text-[#5E6C84] leading-relaxed">
              Structured sprint planning and backlog management for software teams.
            </p>
          </div>

          <div>
            <div className="text-meta font-semibold text-[#172B4D] mb-3">Product</div>
            <ul className="space-y-2 text-meta text-[#5E6C84]">
              <li><a href="#showcase" className="hover:text-[#0052CC]">Showcase</a></li>
              <li><a href="#features" className="hover:text-[#0052CC]">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[#0052CC]">How It Works</a></li>
              <li><a href="#faq" className="hover:text-[#0052CC]">FAQ</a></li>
            </ul>
          </div>

          <div>
            <div className="text-meta font-semibold text-[#172B4D] mb-3">Workspace</div>
            <ul className="space-y-2 text-meta text-[#5E6C84]">
              <li>
                <button type="button" onClick={handleDirectDemo} className="hover:text-[#0052CC] cursor-pointer">
                  Live Demo
                </button>
              </li>
              <li><Link to="/login" className="hover:text-[#0052CC]">Login</Link></li>
              <li><Link to="/register" className="hover:text-[#0052CC]">Get Started</Link></li>
              <li><a href="#faq" className="hover:text-[#0052CC]">FAQ</a></li>
            </ul>
          </div>

          <div>
            <div className="text-meta font-semibold text-[#172B4D] mb-3">Legal</div>
            <ul className="space-y-2 text-meta text-[#5E6C84]">
              <li>
                <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-[#0052CC] cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-[#0052CC] cursor-pointer">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-meta text-[#5E6C84]">
          <span>&copy; {new Date().getFullYear()} SprintX. All rights reserved.</span>
          <span>Private workspace isolation enabled</span>
        </div>
      </footer>

      {/* LEGAL MODAL */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        >
          <div className="glass-panel rounded-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-title font-bold text-[#172B4D]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1 rounded-lg text-[#5E6C84] hover:text-[#172B4D] hover:bg-black/5 cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon size={16} />
              </button>
            </div>
            <p className="text-body text-[#5E6C84] leading-relaxed">
              {legalModal === 'privacy'
                ? 'SprintX isolates every workspace so your projects, specs, and team roster remain private to your account. Demo mode runs locally in your browser session without saving data to our servers.'
                : 'By using SprintX, you agree to use the service responsibly for lawful project planning and requirement management. Workspace owners control member access and project deletion.'}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-full bg-[#0052CC] hover:bg-[#0747A6] text-white text-meta font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
