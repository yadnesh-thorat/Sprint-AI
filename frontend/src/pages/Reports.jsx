import React, { useEffect, useState } from 'react';
import { Loader2, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchWorkspaceProjects, flattenTasks, STATUS_OPTIONS, STATUS_STYLE } from '../lib/workspaceData';

export default function Reports() {
  const { user, activeProjectId } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchWorkspaceProjects(user)
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((err) => console.error('Reports load error:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const tasks = flattenTasks(projects, activeProjectId);
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === 'DONE').length;
  const totalPoints = tasks.reduce((sum, t) => sum + (t.storyPoints || 0), 0);
  const donePoints = tasks
    .filter((t) => t.status === 'DONE')
    .reduce((sum, t) => sum + (t.storyPoints || 0), 0);
  const totalHours = tasks.reduce((sum, t) => sum + (t.estimatedHours || 0), 0);

  // Dynamically derive role breakdown from actual tasks (zero hardcoded ghost roles)
  const roleMap = {};
  tasks.forEach((t) => {
    const role = t.requiredRole || 'FE';
    if (!roleMap[role]) roleMap[role] = { role, count: 0, points: 0, hours: 0, done: 0 };
    roleMap[role].count += 1;
    roleMap[role].points += t.storyPoints || 0;
    roleMap[role].hours += t.estimatedHours || 0;
    if (t.status === 'DONE') roleMap[role].done += 1;
  });
  const roleBreakdown = Object.values(roleMap).sort((a, b) => b.count - a.count);
  const maxRoleHours = Math.max(1, ...roleBreakdown.map((r) => r.hours));

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar">
        <h1 className="text-title font-bold text-[#172B4D]">Reports &amp; Workload</h1>
        <p className="text-meta text-[#5E6C84] mt-1">
          Live sprint completion and role capacity calculated from active tasks.
        </p>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {loading ? (
          <div className="glass-card rounded-xl p-12 flex items-center justify-center gap-2 text-meta text-[#5E6C84]">
            <Loader2 size={16} className="animate-spin text-[#0052CC]" />
            <span>Loading reports...</span>
          </div>
        ) : totalTasks === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <BarChart3 size={24} className="text-[#5E6C84] mx-auto mb-2" />
            <h2 className="text-body font-semibold text-[#172B4D]">No task data yet</h2>
            <p className="text-meta text-[#5E6C84] mt-1">
              Add tasks or import a specification to generate sprint reports.
            </p>
          </div>
        ) : (
          <>
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card rounded-xl p-5">
                <div className="text-meta text-[#5E6C84]">Total Tasks</div>
                <div className="text-display font-bold text-[#172B4D] mt-1 tabular-nums">{totalTasks}</div>
                <div className="text-meta text-[#006644] mt-1">{doneTasks} completed</div>
              </div>
              <div className="glass-card rounded-xl p-5">
                <div className="text-meta text-[#5E6C84]">Story Points</div>
                <div className="text-display font-bold text-[#172B4D] mt-1 tabular-nums">{totalPoints}</div>
                <div className="text-meta text-[#0052CC] mt-1">{donePoints} delivered</div>
              </div>
              <div className="glass-card rounded-xl p-5">
                <div className="text-meta text-[#5E6C84]">Estimated Hours</div>
                <div className="text-display font-bold text-[#172B4D] mt-1 tabular-nums">{totalHours}h</div>
                <div className="text-meta text-[#5E6C84] mt-1">Across {roleBreakdown.length} roles</div>
              </div>
              <div className="glass-card rounded-xl p-5">
                <div className="text-meta text-[#5E6C84]">Completion Rate</div>
                <div className="text-display font-bold text-[#172B4D] mt-1 tabular-nums">
                  {Math.round((doneTasks / totalTasks) * 100)}%
                </div>
                <div className="text-meta text-[#5E6C84] mt-1">Target velocity {user?.defaultVelocity || 20} pts</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Role Workload */}
              <div className="glass-card rounded-xl p-6 space-y-4">
                <h2 className="text-body font-bold text-[#172B4D]">Role Workload Breakdown</h2>
                <div className="space-y-4">
                  {roleBreakdown.map((item) => {
                    const widthPct = Math.max(8, Math.round((item.hours / maxRoleHours) * 100));
                    return (
                      <div key={item.role} className="space-y-1.5">
                        <div className="flex items-center justify-between text-meta">
                          <span className="font-semibold text-[#172B4D]">{item.role}</span>
                          <span className="text-[#5E6C84] tabular-nums">
                            {item.count} tasks / {item.points} pts / {item.hours}h
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#0052CC] transition-all duration-300"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Status Distribution */}
              <div className="glass-card rounded-xl p-6 space-y-4">
                <h2 className="text-body font-bold text-[#172B4D]">Status Distribution</h2>
                <div className="space-y-4">
                  {STATUS_OPTIONS.map((status) => {
                    const count = tasks.filter((t) => (t.status || 'TODO') === status).length;
                    const pct = Math.round((count / totalTasks) * 100);
                    const st = STATUS_STYLE[status];
                    return (
                      <div key={status} className="space-y-1.5">
                        <div className="flex items-center justify-between text-meta">
                          <span className="inline-flex items-center gap-2 font-semibold text-[#172B4D]">
                            <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                            {st.label}
                          </span>
                          <span className="text-[#5E6C84] tabular-nums">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${st.dot}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
