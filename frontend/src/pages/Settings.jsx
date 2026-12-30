import React, { useState, useEffect } from 'react';
import { Save, Download, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user, userProjects, updateProfile } = useAuth();
  const [form, setForm] = useState({
    organization: '',
    role: '',
    teamSize: '5-15 engineers',
    industry: 'Fintech & SaaS',
    estimationScale: 'Fibonacci (1, 2, 3, 5, 8, 13)',
    sprintCadence: '2 Weeks (Standard)',
    defaultVelocity: 20,
    avatarColor: '#0052CC',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      setForm({
        organization: user.organization || '',
        role: user.role || '',
        teamSize: user.teamSize || '5-15 engineers',
        industry: user.industry || 'Fintech & SaaS',
        estimationScale: user.estimationScale || 'Fibonacci (1, 2, 3, 5, 8, 13)',
        sprintCadence: user.sprintCadence || '2 Weeks (Standard)',
        defaultVelocity: user.defaultVelocity || 20,
        avatarColor: user.avatarColor || '#0052CC',
      });
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError(null);
    if (user?.isDemo) {
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
      return;
    }
    setSaving(true);
    try {
      await updateProfile({
        ...form,
        defaultVelocity: parseInt(form.defaultVelocity, 10) || 20,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch (err) {
      setError(err?.message || 'Failed to save workspace settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    const payload = {
      workspace: { ...form, email: user?.email, exportedAt: new Date().toISOString() },
      projects: userProjects,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(form.organization || 'workspace').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-settings.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar flex items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-bold text-[#172B4D]">Workspace Settings</h1>
          <p className="text-meta text-[#5E6C84] mt-1">
            Configure organization details, sprint cadence, and estimation defaults.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-meta font-semibold text-[#172B4D] hover:text-[#0052CC] cursor-pointer"
        >
          <Download size={14} />
          <span>Export JSON</span>
        </button>
      </div>

      <div className="p-4 sm:p-6">
        <form onSubmit={handleSave} className="glass-card rounded-xl p-6 max-w-3xl space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-meta">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-meta font-semibold text-[#5E6C84] mb-1.5">
                Organization Name
              </label>
              <input
                type="text"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#DFE1E6] text-body text-[#172B4D]"
              />
            </div>
            <div>
              <label className="block text-meta font-semibold text-[#5E6C84] mb-1.5">
                Your Role
              </label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#DFE1E6] text-body text-[#172B4D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-meta font-semibold text-[#5E6C84] mb-1.5">
                Sprint Cadence
              </label>
              <select
                value={form.sprintCadence}
                onChange={(e) => setForm({ ...form, sprintCadence: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#DFE1E6] text-body text-[#172B4D]"
              >
                <option>1 Week</option>
                <option>2 Weeks (Standard)</option>
                <option>3 Weeks</option>
                <option>4 Weeks</option>
              </select>
            </div>
            <div>
              <label className="block text-meta font-semibold text-[#5E6C84] mb-1.5">
                Estimation Scale
              </label>
              <select
                value={form.estimationScale}
                onChange={(e) => setForm({ ...form, estimationScale: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#DFE1E6] text-body text-[#172B4D]"
              >
                <option>Fibonacci (1, 2, 3, 5, 8, 13)</option>
                <option>Linear (1, 2, 3, 4, 5)</option>
                <option>T-Shirt (XS, S, M, L, XL)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-meta font-semibold text-[#5E6C84] mb-1.5">
                Default Velocity (points)
              </label>
              <input
                type="number"
                min="1"
                value={form.defaultVelocity}
                onChange={(e) => setForm({ ...form, defaultVelocity: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#DFE1E6] text-body text-[#172B4D]"
              />
            </div>
            <div>
              <label className="block text-meta font-semibold text-[#5E6C84] mb-1.5">
                Accent Color
              </label>
              <div className="flex items-center gap-2 pt-1.5">
                {['#0052CC', '#4F46E5', '#0D9488', '#D97706', '#DC2626'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setForm({ ...form, avatarColor: color })}
                    className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                      form.avatarColor === color ? 'ring-2 ring-offset-2 ring-[#172B4D] scale-110' : ''
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-4">
            <span className="text-meta text-[#5E6C84]">
              {user?.isDemo ? 'Demo mode previews changes without saving to the database.' : 'Changes sync to your account.'}
            </span>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#0052CC] hover:bg-[#0747A6] text-white text-body font-semibold disabled:opacity-50 cursor-pointer"
            >
              {saved ? <Check size={15} /> : <Save size={15} />}
              <span>{saved ? 'Saved' : saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
