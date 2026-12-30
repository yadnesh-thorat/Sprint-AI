import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, FileUp, ArrowRight, Loader2, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchWorkspaceProjects } from '../lib/workspaceData';

export default function SpecsHistory() {
  const { user, setActiveProjectId } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchWorkspaceProjects(user)
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((err) => console.error('Specs history load error:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleOpenProject = (projectId) => {
    setActiveProjectId(projectId);
    navigate('/board');
  };

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-bold text-[#172B4D]">Specs History</h1>
          <p className="text-meta text-[#5E6C84] mt-1">
            Projects generated from uploaded requirement specifications.
          </p>
        </div>
        <Link
          to="/upload"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0052CC] hover:bg-[#0747A6] text-white text-meta font-semibold self-start"
        >
          <FileUp size={14} />
          <span>Upload New Spec</span>
        </Link>
      </div>

      <div className="p-4 sm:p-6">
        {loading ? (
          <div className="glass-card rounded-xl p-12 flex items-center justify-center gap-2 text-meta text-[#5E6C84]">
            <Loader2 size={16} className="animate-spin text-[#0052CC]" />
            <span>Loading specs history...</span>
          </div>
        ) : projects.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <FileText size={24} className="text-[#5E6C84] mx-auto mb-2" />
            <h2 className="text-body font-semibold text-[#172B4D]">No imported specifications yet</h2>
            <p className="text-meta text-[#5E6C84] mt-1">
              Upload a PDF, TXT, or Markdown spec to create your first structured project.
            </p>
            <Link
              to="/upload"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0052CC] text-white text-meta font-semibold"
            >
              <FileUp size={14} />
              <span>Upload Specs</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => {
              const epicCount = (project.epics || []).length;
              const storyCount = (project.epics || []).reduce(
                (sum, e) => sum + (e.stories || []).length,
                0
              );
              const taskCount = (project.epics || []).reduce(
                (sum, e) =>
                  sum + (e.stories || []).reduce((sSum, s) => sSum + (s.tasks || []).length, 0),
                0
              );

              return (
                <div key={project.id} className="glass-card rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#DEEBFF] text-[#0052CC] flex items-center justify-center shrink-0">
                        <FileText size={16} />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-body font-semibold text-[#172B4D] truncate">
                          {project.name}
                        </h2>
                        <div className="flex items-center gap-1.5 text-meta text-[#5E6C84] mt-0.5">
                          <Calendar size={12} />
                          <span>
                            {project.deadline ? `Target ${project.deadline}` : 'No target date'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-200/70 text-center">
                      <div>
                        <div className="text-body font-bold text-[#172B4D] tabular-nums">{epicCount}</div>
                        <div className="text-meta text-[#5E6C84]">Epics</div>
                      </div>
                      <div>
                        <div className="text-body font-bold text-[#172B4D] tabular-nums">{storyCount}</div>
                        <div className="text-meta text-[#5E6C84]">Stories</div>
                      </div>
                      <div>
                        <div className="text-body font-bold text-[#172B4D] tabular-nums">{taskCount}</div>
                        <div className="text-meta text-[#5E6C84]">Tasks</div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenProject(project.id)}
                    className="w-full py-2 px-3 rounded-lg bg-white/80 hover:bg-white border border-slate-200 text-meta font-semibold text-[#0052CC] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Open Sprint Board</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
