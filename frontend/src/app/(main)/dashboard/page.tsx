'use client';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts';
import { useAuth } from '@/lib/auth';
import { 
  BookOpen, BrainCircuit, FileText, Target, 
  Code2, MessageSquare, TrendingUp, Clock, ArrowUpRight, Flame, Trophy
} from 'lucide-react';
import Link from 'next/link';

const activityData = [
  { day: 'M', hours: 1 },
  { day: 'T', hours: 2.5 },
  { day: 'W', hours: 1.5 },
  { day: 'T', hours: 3 },
  { day: 'F', hours: 0 },
  { day: 'S', hours: 4 },
  { day: 'S', hours: 2 },
];

const skillData = [
  { subject: 'Math', A: 80, fullMark: 100 },
  { subject: 'Coding', A: 95, fullMark: 100 },
  { subject: 'Physics', A: 60, fullMark: 100 },
  { subject: 'Logic', A: 85, fullMark: 100 },
  { subject: 'Writing', A: 70, fullMark: 100 },
];

const tools = [
  { name: 'AI Notes', icon: BookOpen, href: '/tools/notes', desc: 'Generate structured study notes from any topic instantly.', accent: 'hover:border-purple-500/30 hover:bg-purple-500/[0.02]' },
  { name: 'Tutor Chat', icon: MessageSquare, href: '/tools/chatbot', desc: 'Ask questions and get instant AI explanations 24/7.', accent: 'hover:border-cyan-500/30 hover:bg-cyan-500/[0.02]' },
  { name: 'Practice Tests', icon: FileText, href: '/tools/practice', desc: 'Create customized question papers for active recall.', accent: 'hover:border-teal-500/30 hover:bg-teal-500/[0.02]' },
  { name: 'Skill Analysis', icon: Target, href: '/tools/skills', desc: 'Map your technical strengths and identify learning gaps.', accent: 'hover:border-orange-500/30 hover:bg-orange-500/[0.02]' },
  { name: 'Code Assistant', icon: Code2, href: '/tools/code', desc: 'Debug, optimize, and thoroughly understand complex code.', accent: 'hover:border-indigo-500/30 hover:bg-indigo-500/[0.02]' },
  { name: 'Mock Interview', icon: BrainCircuit, href: '/tools/interview', desc: 'Practice technical questions with live AI feedback.', accent: 'hover:border-pink-500/30 hover:bg-pink-500/[0.02]' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const currentDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  
  return (
    <div className="flex flex-col gap-6 md:gap-8 pb-10">
      
      {/* ── Top Row: Welcome & Main Stats ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        
        {/* Welcome Section (Spans 8) */}
        <div className="lg:col-span-8 flex flex-col justify-end p-8 md:p-10 rounded-3xl bg-[#050505] border border-white/[0.03] relative overflow-hidden group min-h-[300px]">
          {/* Subtle Video/Noise Overlay could go here. For now, elegant deep gradient. */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#0a0a0f] via-transparent to-[#0a0515] opacity-50 pointer-events-none" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] group-hover:bg-purple-500/30 transition-all duration-700 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[11px] font-semibold tracking-widest text-[var(--text-secondary)] uppercase">{currentDate}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter leading-[1.1] mb-4">
              Welcome back,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                {user?.name || 'Student'}.
              </span>
            </h1>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
              <Link href="/tools/notes">
                <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-black hover:bg-gray-200 rounded-full text-sm font-bold tracking-wide transition-all min-w-[160px]">
                  Start Session <ArrowUpRight size={16} strokeWidth={2.5} />
                </button>
              </Link>
              <p className="text-[var(--text-secondary)] text-sm max-w-xs leading-relaxed">
                You're maintaining a strong 5-day streak. Your next milestone is 7 days.
              </p>
            </div>
          </div>
        </div>

        {/* Small Stats Grid (Spans 4) */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-[#050505] border border-white/[0.03] p-6 flex flex-col justify-between group hover:border-white/10 transition-colors">
            <Clock size={20} className="text-[var(--text-secondary)] group-hover:text-purple-400 transition-colors" />
            <div className="mt-8">
              <div className="text-3xl font-extrabold text-white tracking-tighter">14<span className="text-lg text-[var(--text-secondary)] ml-0.5">h</span></div>
              <div className="text-[10px] font-bold text-[var(--text-secondary)] tracking-widest uppercase mt-1">Study Hours</div>
            </div>
          </div>
          
          <div className="rounded-3xl bg-[#050505] border border-white/[0.03] p-6 flex flex-col justify-between group hover:border-white/10 transition-colors">
            <Flame size={20} className="text-[var(--text-secondary)] group-hover:text-orange-400 transition-colors" />
            <div className="mt-8">
              <div className="text-3xl font-extrabold text-white tracking-tighter">5</div>
              <div className="text-[10px] font-bold text-[var(--text-secondary)] tracking-widest uppercase mt-1">Day Streak</div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#050505] border border-white/[0.03] p-6 flex flex-col justify-between group hover:border-white/10 transition-colors">
            <FileText size={20} className="text-[var(--text-secondary)] group-hover:text-blue-400 transition-colors" />
            <div className="mt-8">
              <div className="text-3xl font-extrabold text-white tracking-tighter">24</div>
              <div className="text-[10px] font-bold text-[var(--text-secondary)] tracking-widest uppercase mt-1">Notes Created</div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#050505] border border-white/[0.03] p-6 flex flex-col justify-between group hover:border-white/10 transition-colors">
            <Trophy size={20} className="text-[var(--text-secondary)] group-hover:text-yellow-400 transition-colors" />
            <div className="mt-8">
              <div className="text-3xl font-extrabold text-white tracking-tighter">156</div>
              <div className="text-[10px] font-bold text-[var(--text-secondary)] tracking-widest uppercase mt-1">Questions Done</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Middle Row: Charts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        
        {/* Activity Chart (Spans 8) */}
        <div className="lg:col-span-8 rounded-3xl bg-[#050505] border border-white/[0.03] p-8 md:p-10 flex flex-col min-h-[400px]">
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Activity Overview</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1">Hours spent learning over the past week.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold">Weekly</button>
              <button className="px-4 py-1.5 rounded-full hover:bg-white/5 text-[var(--text-secondary)] text-xs font-semibold">Monthly</button>
            </div>
          </div>
          
          <div className="flex-1 w-full min-h-[250px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c084fc" stopOpacity={0.25}/>
                      <stop offset="100%" stopColor="#c084fc" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#444" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#444" fontSize={11} tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }}
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '13px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} 
                    itemStyle={{ color: '#fff', fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#c084fc" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart (Spans 4) */}
        <div className="lg:col-span-4 rounded-3xl bg-[#050505] border border-white/[0.03] p-8 md:p-10 flex flex-col min-h-[400px]">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight">Skill Matrix</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">Strengths & weaknesses.</p>
          </div>
          
          <div className="flex-1 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                <PolarGrid stroke="rgba(255,255,255,0.05)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 11, fontWeight: 500 }} />
                <Radar name="Student" dataKey="A" stroke="#2dd4bf" strokeWidth={2} fill="#2dd4bf" fillOpacity={0.15} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '13px' }} 
                  itemStyle={{ color: '#2dd4bf', fontWeight: 600 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Bottom Row: AI Tools ── */}
      <div className="mt-4">
        <h2 className="text-2xl font-bold text-white tracking-tight mb-6">Explore Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {tools.map((tool, idx) => (
            <Link key={idx} href={tool.href}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group flex flex-col p-8 rounded-3xl bg-[#050505] border border-white/[0.03] transition-all duration-300 h-full ${tool.accent}`}
              >
                <div className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center mb-6 text-[var(--text-secondary)] group-hover:text-white transition-colors group-hover:scale-110 duration-300">
                  <tool.icon size={20} strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight mb-2 group-hover:translate-x-1 transition-transform">{tool.name}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 group-hover:translate-x-1 transition-transform delay-75">{tool.desc}</p>
                
                <div className="mt-auto flex items-center gap-2 text-[11px] font-bold text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Launch <ArrowUpRight size={14} className="text-[var(--accent-purple)]" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
      
    </div>
  );
}
