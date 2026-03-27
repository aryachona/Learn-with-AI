'use client';
import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedInput } from '@/components/ui/AnimatedInput';
import { motion } from 'framer-motion';
import { FileText, Download, Play, Sparkles } from 'lucide-react';

export default function PracticeGeneratorPage() {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [paper, setPaper] = useState<any[]>([]);

  const handleGenerate = async () => {
    if (!subject || !topic) return;
    setIsGenerating(true);
    setTimeout(() => {
      setPaper([
        { q: `What is the primary function of ${topic} in ${subject}?`, a: 'It serves as the foundational element linking theory to application.' },
        { q: `List three common misconceptions about ${topic}.`, a: '1. It is too abstract. 2. It has no practical use. 3. It is obsolete.' },
        { q: `Solve a basic problem involving ${topic}.`, a: 'Step 1: Identify variables. Step 2: Apply formula. Answer check.' }
      ]);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 shadow-lg">
          <FileText size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Practice Tests</h1>
          <p className="text-[var(--text-secondary)] text-xs">Create customized question papers</p>
        </div>
      </div>

      {/* Input */}
      <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <AnimatedInput 
            label="Subject" 
            placeholder="e.g. Computer Science" 
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <AnimatedInput 
            label="Topic" 
            placeholder="e.g. Data Structures" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>
        <div className="flex justify-end">
          <GlowButton onClick={handleGenerate} disabled={isGenerating || !subject || !topic} className="flex items-center gap-2">
            <Sparkles size={16} />
            {isGenerating ? 'Generating...' : 'Generate Paper'}
          </GlowButton>
        </div>
      </div>

      {/* Results */}
      {paper.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-white">Your Practice Test</h2>
            <div className="flex gap-2">
              <button onClick={() => alert("PDF Export coming soon!")} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-xs text-[var(--text-secondary)] hover:text-white transition-colors">
                <Download size={14} /> PDF
              </button>
              <button onClick={() => alert("Test Generation engine coming soon!")} className="flex items-center gap-2 px-3 py-2 bg-[var(--accent-purple)] hover:bg-purple-600 rounded-lg text-xs text-white transition-colors">
                <Play size={14} /> Start Test
              </button>
            </div>
          </div>
          
          {paper.map((item, idx) => (
            <div key={idx} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <div className="flex gap-3">
                <div className="text-[var(--accent-cyan)] font-bold text-sm shrink-0 mt-0.5">Q{idx + 1}.</div>
                <div className="flex-1">
                  <p className="text-white text-sm mb-4 leading-relaxed">{item.q}</p>
                  <details className="cursor-pointer group">
                    <summary className="text-xs text-[var(--text-secondary)] hover:text-[var(--accent-pink)] select-none font-medium">Show Answer</summary>
                    <div className="mt-3 p-4 bg-white/[0.03] rounded-xl border border-white/5 text-[var(--text-secondary)] text-sm whitespace-pre-wrap">
                      {item.a}
                    </div>
                  </details>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
