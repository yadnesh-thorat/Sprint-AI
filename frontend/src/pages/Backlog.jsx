import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, ChevronDown, ChevronRight, Plus, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchWorkspaceProjects,
  STATUS_OPTIONS,
  STATUS_STYLE,
  updateWorkspaceTaskStatus,
} from '../lib/workspaceData';

export default function Backlog() {
  const { user, activeProjectId } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [collapsedEpics, setCollapsedEpics] = useState({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchWorkspaceProjects(user)
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((err) => console.error('Backlog load error:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const scopedProjects =
    !activeProjectId || activeProjectId === 'ALL'
      ? projects
      : projects.filter((p) => p.id === activeProjectId);
  const visibleProjects = scopedProjects.length > 0 ? scopedProjects : projects;

  const allRoles = Array.from(
    new Set(
      visibleProjects.flatMap((p) =>
        (p.epics || []).flatMap((e) =>
          (e.stories || []).flatMap((s) => (s.tasks || []).map((t) => t.requiredRole || 'FE'))
        )
      )
    )
  );
  const roleFilters = ['ALL', ...allRoles];

  const handleStatusChange = async (taskId, newStatus) => {
    setProjects((prev) =>
      prev.map((p) => ({
        ...p,
        epics: (p.epics || []).map((e) => ({
          ...e,
          stories: (e.stories || []).map((s) => ({
            ...s,
            tasks: (s.tasks || []).map((t) =>
              String(t.id) === String(taskId) ? { ...t, status: newStatus } : t
            ),
          })),
        })),
      }))
    );
    try {
      await updateWorkspaceTaskStatus(user, taskId, newStatus);
    } catch (err) {
      console.error('Failed to update task status:', err);
    }
  };

  const toggleEpic = (epicId) => {
    setCollapsedEpics((prev) => ({ ...prev, [epicId]: !prev[epicId] }));
  };

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-bold text-[#172B4D]">Backlog</h1>
          <p className="text-meta text-[#5E6C84] mt-1">
            Review epics, stories, and tasks across your workspace.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center bg-slate-200/70 p-0.5 rounded-lg border border-slate-200">
            {roleFilters.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1 rounded-md text-meta font-semibold transition-colors cursor-pointer ${
                  roleFilter === r ? 'bg-white text-[#0052CC] shadow-xs' : 'text-[#5E6C84]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0052CC] hover:bg-[#0747A6] text-white text-meta font-semibold"
          >
            <Plus size={14} />
            <span>Import Spec</span>
          </Link>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {loading ? (
          <div className="glass-card rounded-xl p-12 flex items-center justify-center gap-2 text-meta text-[#5E6C84]">
            <Loader2 size={16} className="animate-spin text-[#0052CC]" />
            <span>Loading backlog...</span>
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <h2 className="text-body font-semibold text-[#172B4D]">No backlog items yet</h2>
            <p className="text-meta text-[#5E6C84] mt-1">
              Upload a specification document to generate epics, stories, and tasks.
            </p>
            <Link
              to="/upload"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0052CC] text-white text-meta font-semibold"
            >
              <Plus size={14} />
              <span>Upload Specs</span>
            </Link>
          </div>
        ) : (
          visibleProjects.map((project) =>
            (project.epics || []).map((epic) => {
              const isCollapsed = Boolean(collapsedEpics[epic.id]);
              const epicTasks = (epic.stories || []).flatMap((s) =>
                (s.tasks || [])
                  .filter((t) => roleFilter === 'ALL' || (t.requiredRole || 'FE') === roleFilter)
                  .map((t) => ({ ...t, storyTitle: s.title }))
              );
              const totalPoints = epicTasks.reduce((sum, t) => sum + (t.storyPoints || 0), 0);

              return (
                <div key={epic.id} className="glass-card rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleEpic(epic.id)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-4 bg-white/70 hover:bg-white transition-colors cursor-pointer text-left"
                    aria-expanded={!isCollapsed}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {isCollapsed ? (
                        <ChevronRight size={16} className="text-[#5E6C84] shrink-0" />
                      ) : (
                        <ChevronDown size={16} className="text-[#5E6C84] shrink-0" />
                      )}
                      <Layers size={15} className="text-[#0052CC] shrink-0" />
                      <span className="text-body font-semibold text-[#172B4D] truncate">
                        {epic.title}
                      </span>
                      <span className="text-meta text-[#5E6C84] hidden sm:inline truncate">
                        {project.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 text-meta text-[#5E6C84]">
                      <span>{epicTasks.length} tasks</span>
                      <span className="font-semibold text-[#172B4D]">{totalPoints} pts</span>
                    </div>
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-slate-200/70">
                      {epicTasks.length === 0 ? (
                        <div className="px-4 py-4 text-meta text-[#5E6C84]">
                          No tasks match this role filter.
                        </div>
                      ) : (
                        epicTasks.map((task) => {
                          const st = STATUS_STYLE[task.status] || STATUS_STYLE.TODO;
                          const shortId =
                            typeof task.id === 'string' && task.id.startsWith('SPX')
                              ? task.id
                              : `SPX-${String(task.id).slice(0, 4)}`;
                          return (
                            <div
                              key={task.id}
                              className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/60 transition-colors"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-meta font-mono font-semibold text-[#5E6C84] shrink-0">
                                    {shortId}
                                  </span>
                                  <span className="text-body font-medium text-[#172B4D] truncate">
                                    {task.title}
                                  </span>
                                </div>
                                <div className="text-meta text-[#5E6C84] mt-0.5 truncate">
                                  {task.storyTitle}
                                </div>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-meta font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#42526E]">
                                  {task.requiredRole || 'FE'}
                                </span>
                                <span className="text-meta text-[#5E6C84] w-12 text-right tabular-nums">
                                  {task.storyPoints || 0} pts
                                </span>
                                <select
                                  aria-label={`Change status for ${task.title}`}
                                  value={task.status || 'TODO'}
                                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                  className={`text-meta font-semibold px-2.5 py-1 rounded-md border border-slate-200 cursor-pointer ${st.bg} ${st.text}`}
                                >
                                  {STATUS_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>
                                      {STATUS_STYLE[opt].label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )
        )}
      </div>
    </div>
  );
}
