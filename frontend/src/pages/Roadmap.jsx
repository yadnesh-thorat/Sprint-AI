import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Layers, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchWorkspaceProjects } from '../lib/workspaceData';

export default function Roadmap() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchWorkspaceProjects(user)
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((err) => console.error('Roadmap load error:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar flex items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-bold text-[#172B4D]">Roadmap</h1>
          <p className="text-meta text-[#5E6C84] mt-1">
            Track epic completion and target deadlines across projects.
          </p>
        </div>
        <Link
          to="/board"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-meta font-semibold text-[#172B4D] hover:text-[#0052CC]"
        >
          <span>Open Board</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {loading ? (
          <div className="glass-card rounded-xl p-12 flex items-center justify-center gap-2 text-meta text-[#5E6C84]">
            <Loader2 size={16} className="animate-spin text-[#0052CC]" />
            <span>Loading roadmap...</span>
          </div>
        ) : projects.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <h2 className="text-body font-semibold text-[#172B4D]">No projects on roadmap yet</h2>
            <p className="text-meta text-[#5E6C84] mt-1">
              Create a project or import a spec to see epic timelines here.
            </p>
          </div>
        ) : (
          projects.map((project) => {
            const epics = project.epics || [];
            return (
              <div key={project.id} className="glass-card rounded-xl overflow-hidden">
                <div className="px-5 py-4 bg-white/70 border-b border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="text-body font-bold text-[#172B4D]">{project.name}</h2>
                  <div className="inline-flex items-center gap-1.5 text-meta text-[#5E6C84]">
                    <Calendar size={14} />
                    <span>{project.deadline ? `Target ${project.deadline}` : 'No target date set'}</span>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {epics.length === 0 ? (
                    <p className="text-meta text-[#5E6C84]">No epics added to this project yet.</p>
                  ) : (
                    epics.map((epic) => {
                      const tasks = (epic.stories || []).flatMap((s) => s.tasks || []);
                      const done = tasks.filter((t) => t.status === 'DONE').length;
                      const inProgress = tasks.filter(
                        (t) => t.status === 'IN_PROGRESS' || t.status === 'IN_REVIEW'
                      ).length;
                      const donePct = tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0;
                      const activePct =
                        tasks.length > 0 ? Math.round((inProgress / tasks.length) * 100) : 0;

                      return (
                        <div key={epic.id} className="space-y-2">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2 min-w-0">
                              <Layers size={14} className="text-[#0052CC] shrink-0" />
                              <span className="text-body font-medium text-[#172B4D] truncate">
                                {epic.title}
                              </span>
                            </div>
                            <span className="text-meta text-[#5E6C84] shrink-0 tabular-nums">
                              {done} / {tasks.length} done ({donePct}%)
                            </span>
                          </div>
                          <div className="w-full h-3 rounded-full bg-slate-200/80 overflow-hidden flex">
                            <div
                              className="h-full bg-[#36B37E] transition-all duration-300"
                              style={{ width: `${donePct}%` }}
                              title={`${done} completed`}
                            />
                            <div
                              className="h-full bg-[#0052CC] transition-all duration-300"
                              style={{ width: `${activePct}%` }}
                              title={`${inProgress} in progress or review`}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="px-5 py-3 bg-white/40 border-t border-slate-200/70 flex items-center gap-6 text-meta text-[#5E6C84]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#36B37E]" />
                    Done
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#0052CC]" />
                    Active
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-slate-200" />
                    To Do
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
