import { supabase } from './supabase';

export const DEMO_MEMBERS = [
  { id: 'demo-fe-1', name: 'Aarav Patel', role: 'Frontend Engineer' },
  { id: 'demo-be-1', name: 'Maya Nair', role: 'Backend Engineer' },
  { id: 'demo-qa-1', name: 'Rohan Desai', role: 'QA Engineer' },
];

export const DEMO_BOARD_PROJECTS = [
  {
    id: 'demo-project-1',
    name: 'Acme Payments v2 (Demo)',
    deadline: '2027-01-31',
    created_at: '2026-12-20T09:00:00Z',
    epics: [
      {
        id: 'demo-epic-1',
        title: 'Checkout & Payments',
        stories: [
          {
            id: 'demo-story-1',
            title: 'Card & UPI Checkout Flow',
            description: 'End-to-end payment flow with instant confirmation and retry states.',
            tasks: [
              {
                id: 'SPX-101',
                title: 'Build responsive checkout form',
                description: 'Card number, expiry, CVC validation, and accessible error states.',
                status: 'IN_PROGRESS',
                requiredRole: 'FE',
                storyPoints: 5,
                estimatedHours: 8,
                assignedTo: DEMO_MEMBERS[0],
                subtasks: [
                  { id: 'ds-1', title: 'Add card formatting mask', done: true },
                  { id: 'ds-2', title: 'Wire inline validation messages', done: false },
                ],
              },
              {
                id: 'SPX-102',
                title: 'Add idempotent payment intent API',
                description: 'Prevent duplicate charges on network retry using idempotency keys.',
                status: 'IN_REVIEW',
                requiredRole: 'BE',
                storyPoints: 5,
                estimatedHours: 10,
                assignedTo: DEMO_MEMBERS[1],
                subtasks: [
                  { id: 'ds-3', title: 'Persist idempotency key', done: true },
                  { id: 'ds-4', title: 'Add timeout retry tests', done: true },
                ],
              },
              {
                id: 'SPX-103',
                title: 'Verify webhook signature & failure recovery',
                description: 'Automated integration checks for declined and expired cards.',
                status: 'TODO',
                requiredRole: 'QA',
                storyPoints: 3,
                estimatedHours: 6,
                assignedTo: DEMO_MEMBERS[2],
                subtasks: [],
              },
              {
                id: 'SPX-104',
                title: 'Design receipt PDF export',
                description: 'Generate downloadable payment receipt with GST summary.',
                status: 'DONE',
                requiredRole: 'FE',
                storyPoints: 2,
                estimatedHours: 4,
                assignedTo: DEMO_MEMBERS[0],
                subtasks: [{ id: 'ds-5', title: 'Match invoice print layout', done: true }],
              },
            ],
          },
        ],
      },
      {
        id: 'demo-epic-2',
        title: 'Security & Observability',
        stories: [
          {
            id: 'demo-story-2',
            title: 'Rate Limiting & Audit Log',
            description: 'Protect checkout routes and log key merchant actions.',
            tasks: [
              {
                id: 'SPX-105',
                title: 'Add per-workspace rate limit rules',
                description: 'Enforce burst limits on payment initiation endpoints.',
                status: 'TODO',
                requiredRole: 'BE',
                storyPoints: 3,
                estimatedHours: 6,
                assignedTo: DEMO_MEMBERS[1],
                subtasks: [],
              },
              {
                id: 'SPX-106',
                title: 'Ship merchant audit log table',
                description: 'Searchable log of refunds, payouts, and role updates.',
                status: 'IN_PROGRESS',
                requiredRole: 'FE',
                storyPoints: 3,
                estimatedHours: 6,
                assignedTo: DEMO_MEMBERS[0],
                subtasks: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const STATUS_OPTIONS = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];

export const STATUS_STYLE = {
  TODO: { label: 'TO DO', bg: 'bg-slate-100', text: 'text-[#42526E]', dot: 'bg-[#5E6C84]' },
  IN_PROGRESS: { label: 'IN PROGRESS', bg: 'bg-[#DEEBFF]', text: 'text-[#0052CC]', dot: 'bg-[#0052CC]' },
  IN_REVIEW: { label: 'IN REVIEW', bg: 'bg-[#FFF0B3]', text: 'text-[#172B4D]', dot: 'bg-[#FFAB00]' },
  DONE: { label: 'DONE', bg: 'bg-[#E3FCEF]', text: 'text-[#006644]', dot: 'bg-[#36B37E]' },
};

const DEMO_PROJECTS_KEY = 'sprintx_demo_custom_projects';

export function getDemoProjects() {
  try {
    const raw = sessionStorage.getItem(DEMO_PROJECTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    // ignore storage parse error
  }
  return DEMO_BOARD_PROJECTS;
}

export function saveDemoProject(newProject) {
  const existing = getDemoProjects();
  const next = [newProject, ...existing.filter((p) => p.id !== newProject.id)];
  sessionStorage.setItem(DEMO_PROJECTS_KEY, JSON.stringify(next));
  return next;
}

export async function fetchWorkspaceProjects(user) {
  if (!user) return [];
  if (user.isDemo) return getDemoProjects();

  const { data, error } = await supabase
    .from('projects')
    .select(`
      id, name, deadline, created_at,
      epics (
        id, title,
        stories (
          id, title, description,
          tasks (
            id, title, description, status, required_role, story_points, estimated_hours,
            assigned_to,
            team_members!tasks_assigned_to_fkey ( id, name, role ),
            subtasks ( id, title, done )
          )
        )
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) throw error;

  return (data || []).map((p) => ({
    ...p,
    epics: (p.epics || []).map((e) => ({
      ...e,
      stories: (e.stories || []).map((s) => ({
        ...s,
        tasks: (s.tasks || []).map((t) => ({
          ...t,
          requiredRole: t.required_role || 'FE',
          storyPoints: t.story_points || 0,
          estimatedHours: t.estimated_hours || 0,
          assignedTo: t.team_members || null,
          subtasks: t.subtasks || [],
        })),
      })),
    })),
  }));
}

export function flattenTasks(projects, activeProjectId) {
  const scoped =
    !activeProjectId || activeProjectId === 'ALL'
      ? projects
      : projects.filter((p) => p.id === activeProjectId);
  const target = scoped.length > 0 ? scoped : projects;

  const list = [];
  target.forEach((p) => {
    (p.epics || []).forEach((e) => {
      (e.stories || []).forEach((s) => {
        (s.tasks || []).forEach((t) => {
          list.push({
            ...t,
            projectId: p.id,
            projectName: p.name,
            epicId: e.id,
            epicTitle: e.title,
            storyId: s.id,
            storyTitle: s.title,
          });
        });
      });
    });
  });
  return list;
}

export async function updateWorkspaceTaskStatus(user, taskId, status) {
  const sId = String(taskId);
  if (user?.isDemo || sId.startsWith('SPX-')) return;
  await supabase.from('tasks').update({ status }).eq('id', sId);
}
