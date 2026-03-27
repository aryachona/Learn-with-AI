'use client';
import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { motion } from 'framer-motion';
import { Target, ArrowRight } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const mockResult = [
  { subject: 'Algorithms', value: 65, fullMark: 100 },
  { subject: 'System Design', value: 40, fullMark: 100 },
  { subject: 'React', value: 90, fullMark: 100 },
  { subject: 'Databases', value: 55, fullMark: 100 },
  { subject: 'Testing', value: 30, fullMark: 100 },
];

export default function SkillAnalyzerPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg">
          <Target size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Skill Analysis</h1>
          <p className="text-[var(--text-secondary)] text-xs">Identify gaps and get a learning path</p>
        </div>
      </div>

      {!showResults ? (
        <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-10 md:p-14 text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(249,115,22,0.3)]">
            <Target size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Discover Your Hidden Skill Gaps</h2>
          <p className="text-[var(--text-secondary)] text-sm mb-8 max-w-md mx-auto leading-relaxed">Take our 10-minute adaptive assessment to map your technical strengths and find areas for improvement.</p>
          <GlowButton onClick={startAnalysis} disabled={isAnalyzing} className="px-8 py-3.5 text-base">
            {isAnalyzing ? 'Analyzing Profile...' : 'Start Assessment'}
          </GlowButton>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 flex flex-col">
            <h3 className="text-base font-bold text-white mb-4">Your Skill Profile</h3>
            <div className="flex-1 w-full min-h-[350px]">
               <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={mockResult} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                  <PolarGrid stroke="rgba(255,255,255,0.07)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 11 }} />
                  <Radar name="Skills" dataKey="value" stroke="#f97316" strokeWidth={2} fill="#ea580c" fillOpacity={0.3} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#12121a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', fontSize: '12px' }} 
                    itemStyle={{ color: '#f97316' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-red-500/15 bg-red-500/[0.03] p-5">
              <h3 className="text-sm font-bold text-red-400 mb-2">Critical Gap: Testing</h3>
              <p className="text-[var(--text-secondary)] text-xs mb-4 leading-relaxed">Your knowledge of automated testing and TDD is holding back your overall engineering profile.</p>
              <button onClick={() => alert("Skill gap remediation module coming soon!")} className="flex items-center gap-2 text-xs text-white bg-red-500/15 hover:bg-red-500/25 px-4 py-2 rounded-lg transition-colors font-medium">
                View Learning Path <ArrowRight size={14} />
              </button>
            </div>
            <div className="rounded-2xl border border-orange-500/15 bg-orange-500/[0.03] p-5">
              <h3 className="text-sm font-bold text-orange-400 mb-2">Growth Area: System Design</h3>
              <p className="text-[var(--text-secondary)] text-xs mb-4 leading-relaxed">Basic understanding of architectures but need deeper knowledge on scalability.</p>
              <button onClick={() => alert("Skill gap remediation module coming soon!")} className="flex items-center gap-2 text-xs text-white bg-orange-500/15 hover:bg-orange-500/25 px-4 py-2 rounded-lg transition-colors font-medium">
                View Learning Path <ArrowRight size={14} />
              </button>
            </div>
            <div className="rounded-2xl border border-green-500/15 bg-green-500/[0.03] p-5">
              <h3 className="text-sm font-bold text-green-400 mb-2">Strength: React</h3>
              <p className="text-[var(--text-secondary)] text-xs leading-relaxed">Top 10% for frontend UI engineering. Keep up the great work!</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
