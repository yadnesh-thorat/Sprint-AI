import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_META = {
  '/': {
    title: 'SprintX — Turn Software Specifications into Structured Agile Sprints',
    description:
      'Upload PDFs, PRDs, or SRS documents and organize features into epics, user stories, and role-balanced Kanban sprints. Try the live demo with no password.',
    robots: 'index, follow',
  },
  '/login': {
    title: 'Sign In — SprintX',
    description:
      'Sign in to your SprintX workspace to manage sprint boards, backlogs, and team assignments—or launch the live demo without a password.',
    robots: 'index, follow',
  },
  '/register': {
    title: 'Create Account — SprintX',
    description:
      'Create a free SprintX workspace to turn software specifications into structured epics, stories, and balanced sprint plans.',
    robots: 'index, follow',
  },
  '/board': {
    title: 'Active Sprints — SprintX',
    description: 'Manage your active Kanban sprint board, filter by role, and track task progress.',
    robots: 'noindex, nofollow',
  },
  '/backlog': {
    title: 'Backlog — SprintX',
    description: 'Review and prioritize epics, stories, and tasks across your SprintX workspace.',
    robots: 'noindex, nofollow',
  },
  '/roadmap': {
    title: 'Roadmap — SprintX',
    description: 'Track epic completion and target deadlines across your SprintX projects.',
    robots: 'noindex, nofollow',
  },
  '/my-tasks': {
    title: 'My Tasks — SprintX',
    description: 'View and update tasks assigned to you across all SprintX projects.',
    robots: 'noindex, nofollow',
  },
  '/upload': {
    title: 'Upload Specs — SprintX',
    description: 'Import PDF, TXT, or Markdown specifications to generate structured sprint backlogs.',
    robots: 'noindex, nofollow',
  },
  '/dashboard': {
    title: 'Import Requirements — SprintX',
    description: 'Import PDF, TXT, or Markdown specifications to generate structured sprint backlogs.',
    robots: 'noindex, nofollow',
  },
  '/sample-pdf': {
    title: 'Sample Specification PDF — SprintX',
    description: 'Download and preview a sample SRS PDF to test SprintX sprint generation.',
    robots: 'noindex, nofollow',
  },
  '/specs': {
    title: 'Specs History — SprintX',
    description: 'Browse projects generated from previously imported requirement specifications.',
    robots: 'noindex, nofollow',
  },
  '/reports': {
    title: 'Reports & Workload — SprintX',
    description: 'Inspect sprint completion metrics and role workload distribution.',
    robots: 'noindex, nofollow',
  },
  '/team': {
    title: 'Team — SprintX',
    description: 'Manage engineering squad members and roles in your SprintX workspace.',
    robots: 'noindex, nofollow',
  },
  '/settings': {
    title: 'Workspace Settings — SprintX',
    description: 'Configure organization profile, sprint cadence, estimation scale, and defaults.',
    robots: 'noindex, nofollow',
  },
  '/admin': {
    title: 'Admin Console — SprintX',
    description: 'Platform administration console for SprintX.',
    robots: 'noindex, nofollow',
  },
};

function upsertMeta(selector, attr, key, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isSharedBoard = pathname.startsWith('/board/');
    const meta =
      ROUTE_META[pathname] ||
      (isSharedBoard
        ? {
            title: 'Shared Sprint Board — SprintX',
            description: 'View this shared SprintX Kanban sprint board.',
            robots: 'noindex, nofollow',
          }
        : ROUTE_META['/']);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname}`;
    const ogImageUrl = `${origin}/og-image.jpg`;

    document.title = meta.title;
    upsertCanonical(canonicalUrl);
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[name="robots"]', 'name', 'robots', meta.robots);

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  }, [pathname]);

  return null;
}
