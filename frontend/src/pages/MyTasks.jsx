import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchWorkspaceProjects,
  flattenTasks,
  STATUS_OPTIONS,
  STATUS_STYLE,
  updateWorkspaceTaskStatus,
} from '../lib/workspaceData';

export default function MyTasks() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchWorkspaceProjects(user)
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((err) => console.error('My tasks load error:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const allTasks = flattenTasks(projects, 'ALL');
  const myTasks = user?.isDemo
    ? allTasks.filter((t) => t.assignedTo?.name === 'Aarav Patel')
    : allTasks.filter((t) => {
        const assigneeName = t.assignedTo?.name?.toLowerCase() || '';
        const userName = user?.name?.toLowerCase() || '';
        return (userName && assigneeName.includes(userName)) || !t.assignedTo;
      });

  const filtered =
    statusFilter === 'ALL'
      ? myTasks
      : myTasks.filter((t) => (t.status || 'TODO') === statusFilter);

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
      console.error('Status update error:', err);
    }
  };

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-bold text-[#172B4D]">My Tasks</h1>
          <p className="text-meta text-[#5E6C84] mt-1">
            {user?.isDemo
              ? 'Previewing tasks assigned to Aarav Patel in demo mode.'
              : 'Your assigned and unassigned queue across all projects.'}
          </p>
        </div>
        <div className="inline-flex items-center bg-slate-200/70 p-0.5 rounded-lg border border-slate-200 flex-wrap">
          {['ALL', ...STATUS_OPTIONS].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setStatusFilter(opt)}
              className={`px-3 py-1 rounded-md text-meta font-semibold transition-colors cursor-pointer ${
                statusFilter === opt ? 'bg-white text-[#0052CC] shadow-xs' : 'text-[#5E6C84]'
              }`}
            >
              {opt === 'ALL' ? 'ALL' : STATUS_STYLE[opt].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {loading ? (
          <div className="glass-card rounded-xl p-12 flex items-center justify-center gap-2 text-meta text-[#5E6C84]">
            <Loader2 size={16} className="animate-spin text-[#0052CC]" />
            <span>Loading tasks...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <CheckSquare size={24} className="text-[#5E6C84] mx-auto mb-2" />
            <h2 className="text-body font-semibold text-[#172B4D]">No tasks in this view</h2>
            <p className="text-meta text-[#5E6C84] mt-1">
              Try clearing the status filter or check the active sprint board.
            </p>
            <Link
              to="/board"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0052CC] text-white text-meta font-semibold"
            >
              <span>Go to Board</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="glass-card rounded-xl divide-y divide-slate-200/70 overflow-hidden">
            {filtered.map((task) => {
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
                      {task.projectName} / {task.epicTitle}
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
            })}
          </div>
        )}
      </div>
    </div>
  );
}
