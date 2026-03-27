'use client';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAuth } from '@/lib/auth';
import { User, Settings, Award, Edit3, LogOut, Flame, Trophy, Puzzle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">My Profile</h1>
          <p className="text-[var(--text-secondary)] text-sm">Manage your account and view progress.</p>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-500/8 hover:bg-red-500/15 border border-red-500/15 text-red-400 hover:text-red-300 rounded-xl transition-all font-medium text-sm">
          <LogOut size={16}/> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Profile Card */}
        <div className="rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden relative">
          <div className="h-24 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgMTAgMCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==')] opacity-50" />
          </div>
          <div className="px-6 pb-6 pt-0 text-center relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 mx-auto flex items-center justify-center text-2xl font-bold text-white shadow-lg ring-4 ring-[#0a0a0f] -mt-10 relative z-10">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <h2 className="text-lg font-bold text-white mt-4 mb-0.5">{user?.name || 'Student User'}</h2>
            <p className="text-[var(--text-secondary)] text-xs mb-5">{user?.email || 'student@edunova.ai'}</p>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 text-white text-sm font-medium transition-all">
              <Edit3 size={14} /> Edit Profile
            </button>
          </div>
        </div>

        {/* Achievements + Preferences */}
        <div className="lg:col-span-2 space-y-5">
          {/* Achievements */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
            <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
              <Award size={16} className="text-yellow-400" /> Learning Achievements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-orange-500/10 bg-orange-500/[0.03] p-4 text-center">
                <Flame size={24} className="mx-auto mb-2 text-orange-400" />
                <div className="text-xl font-bold text-white">5 Days</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">Current Streak</div>
              </div>
              <div className="rounded-xl border border-yellow-500/10 bg-yellow-500/[0.03] p-4 text-center">
                <Trophy size={24} className="mx-auto mb-2 text-yellow-400" />
                <div className="text-xl font-bold text-white">Top 10%</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">React Skills</div>
              </div>
              <div className="rounded-xl border border-purple-500/10 bg-purple-500/[0.03] p-4 text-center">
                <Puzzle size={24} className="mx-auto mb-2 text-purple-400" />
                <div className="text-xl font-bold text-white">156</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">Questions Solved</div>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
            <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2"> 
              <Settings size={16} className="text-[var(--text-secondary)]" /> Preferences
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div>
                  <div className="font-medium text-white text-sm">Email Notifications</div>
                  <div className="text-xs text-[var(--text-secondary)]">Get progress reports and AI tips</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                  <div className="w-10 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--accent-purple)]"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div>
                  <div className="font-medium text-white text-sm">Daily Reminder</div>
                  <div className="text-xs text-[var(--text-secondary)]">Keep your learning streak alive</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                  <div className="w-10 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--accent-purple)]"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
