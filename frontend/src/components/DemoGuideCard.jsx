import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Kanban, MousePointerClick, Filter, FileUp, HelpCircle, X } from 'lucide-react';

const DEMO_GUIDE_KEY = 'sprintx_demo_guide_dismissed';

const GUIDE_ITEMS = [
  {
    icon: Kanban,
    title: 'Drag and drop tasks',
    desc: 'Move cards across TO DO, IN PROGRESS, IN REVIEW, and DONE.',
  },
  {
    icon: MousePointerClick,
    title: 'Open any task card',
    desc: 'Click a ticket to inspect subtasks, role, and story points.',
  },
  {
    icon: Filter,
    title: 'Filter and search',
    desc: 'Use role pills or press / to search. Filters sync to the URL.',
  },
  {
    icon: FileUp,
    title: 'Download & try Sample PDF',
    desc: 'Open Sample PDF in the sidebar, download it, and upload it in Upload Specs.',
    to: '/sample-pdf',
  },
];

export default function DemoGuideCard() {
  const [dismissed, setDismissed] = useState(
    () => sessionStorage.getItem(DEMO_GUIDE_KEY) === '1'
  );

  const handleDismiss = () => {
    sessionStorage.setItem(DEMO_GUIDE_KEY, '1');
    setDismissed(true);
  };

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => {
          sessionStorage.removeItem(DEMO_GUIDE_KEY);
          setDismissed(false);
        }}
        className="fixed bottom-3 right-4 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel text-meta font-semibold text-[#172B4D] hover:text-[#0052CC] transition-colors cursor-pointer shadow-sm"
        aria-label="Open demo quick guide"
      >
        <HelpCircle size={14} />
        <span>Demo guide</span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Demo quick guide"
      className="fixed bottom-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl glass-panel p-4 text-[#172B4D]"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h2 className="text-body font-bold text-[#172B4D]">Welcome to Demo Mode</h2>
          <p className="text-meta text-[#5E6C84] mt-0.5">Quick guide to what you can try</p>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 rounded-lg text-[#5E6C84] hover:text-[#172B4D] hover:bg-black/5 transition-colors cursor-pointer"
          aria-label="Close demo guide"
        >
          <X size={14} />
        </button>
      </div>

      <ul className="space-y-2.5 mb-4">
        {GUIDE_ITEMS.map(({ icon: Icon, title, desc, to }) => (
          <li key={title} className="flex items-start gap-2.5">
            <span className="mt-0.5 w-6 h-6 rounded-lg bg-[#DEEBFF] text-[#0052CC] flex items-center justify-center shrink-0">
              <Icon size={13} />
            </span>
            <div className="min-w-0">
              {to ? (
                <Link
                  to={to}
                  onClick={handleDismiss}
                  className="text-meta font-semibold text-[#0052CC] hover:underline leading-tight block"
                >
                  {title}
                </Link>
              ) : (
                <div className="text-meta font-semibold text-[#172B4D] leading-tight">{title}</div>
              )}
              <div className="text-meta text-[#5E6C84] leading-snug">{desc}</div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70">
        <Link
          to="/register"
          className="text-meta font-semibold text-[#0052CC] hover:underline"
        >
          Create free account
        </Link>
        <button
          type="button"
          onClick={handleDismiss}
          className="px-4 py-1.5 rounded-full bg-[#0052CC] hover:bg-[#0747A6] text-white text-meta font-semibold transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </aside>
  );
}
