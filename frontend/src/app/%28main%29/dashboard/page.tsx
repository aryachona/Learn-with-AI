'use client';
import { GlassCard } from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { useAuth } from '@/lib/auth';
import { 
  BookOpen, BrainCircuit, FileText, Target, 
  Code2, MessageSquare, TrendingUp, Award, Clock 
} from 'lucide-react';
import Link from 'next/link';

// Mock Data
const activityData = [
  { day: 'Mon', hours: 1 },
  { day: 'Tue', hours: 2.5 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 3 },
  { day: 'Fri', hours: 0 },
  { day: 'Sat', hours: 4 },
  { day: 'Sun', hours: 2 },
];

const skillData = [
  { subject: 'Math', A: 80, fullMark: 100 },
  { subject: 'Coding', A: 95, fullMark: 100 },
  { subject: 'Physics', A: 60, fullMark: 100 },
  { subject: 'Logic', A: 85, fullMark: 100 },
  { subject: 'Writing', A: 70, fullMark: 100 },
];

const stats = [
  { label: 'Study Hours', value: '14h', icon: Clock, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { label: 'Notes Created', value: '24', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { label: 'Questions Solved', value: '156', icon: Target, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  { label: 'Current Streak', value: '5 days', icon: TrendingUp, color: 'text-pink-400', bg: 'bg-pink-400/10' },
];

const tools = [
  { name: 'AI Notes', icon: BookOpen, href: '/tools/notes', color: 'from-purple-500 to-pink-500' },
  { name: 'Tutor Chat', icon: MessageSquare, href: '/tools/chatbot', color: 'from-blue-500 to-cyan-500' },
  { name: 'Practice', icon: FileText, href: '/tools/practice', color: 'from-cyan-500 to-teal-500' },
  { name: 'Skill Gap', icon: Target, href: '/tools/skills', color: 'from-orange-500 to-red-500' },
  { name: 'Code Assist', icon: Code2, href: '/tools/code', color: 'from-indigo-500 to-purple-500' },
  { name: 'Interview', icon: BrainCircuit, href: '/tools/interview', color: 'from-pink-500 to-rose-500' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <GlassCard className="p-8 border-[var(--accent-purple)] border-opacity-30 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-[var(--accent-purple)] rounded-full blur-[100px] opacity-20 pointer-events-none" />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, <span className="gradient-text">{user?.name || 'Student'}</span>! 👋
          </h1>
          <p className="text-[var(--text-secondary)]">You're doing great. Keep up the 5-day streak!</p>
        </div>
      </GlassCard>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <GlassCard key={idx} delay={idx * 0.1} className="p-6 flex items-center gap-4 hover:border-white/20 transition-colors">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <div className="text-[var(--text-secondary)] text-sm font-medium">{stat.label}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6 lg:col-span-2 flex flex-col" delay={0.2}>
          <h3 className="font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-[var(--accent-cyan)]" />
            Weekly Activity
          </h3>
          <div className="flex-1 min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#8888a0" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#8888a0" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#12121a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="hours" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col" delay={0.3}>
          <h3 className="font-bold text-white mb-6 flex items-center gap-2">
            <Target size={18} className="text-[var(--accent-pink)]" />
            Skill Assessment
          </h3>
          <div className="flex-1 flex items-center justify-center min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#8888a0', fontSize: 12 }} />
                <Radar name="Student" dataKey="A" stroke="#06b6d4" strokeWidth={2} fill="#06b6d4" fillOpacity={0.4} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#12121a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} 
                  itemStyle={{ color: '#06b6d4' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Quick Access Tools */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Quick Tools</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {tools.map((tool, idx) => (
            <Link key={idx} href={tool.href}>
              <GlassCard delay={0.4 + (idx * 0.05)} className="p-4 flex flex-col items-center justify-center gap-3 hover:bg-white/5 group border border-transparent hover:border-white/10 transition-all cursor-pointer h-full">
                <div className={`p-3 rounded-full bg-gradient-to-br ${tool.color} group-hover:scale-110 transition-transform shadow-lg`}>
                  <tool.icon size={20} className="text-white" />
                </div>
                <span className="text-sm font-medium text-[var(--text-secondary)] group-hover:text-white transition-colors">{tool.name}</span>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
