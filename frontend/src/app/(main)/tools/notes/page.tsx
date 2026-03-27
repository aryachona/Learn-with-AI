'use client';
import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedInput } from '@/components/ui/AnimatedInput';
import { motion } from 'framer-motion';
import { BookOpen, Download, Copy, Save, Sparkles } from 'lucide-react';

export default function NotesGeneratorPage() {
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [notes, setNotes] = useState('');

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    setTimeout(() => {
      setNotes(`# ${topic}\n\n## Overview\nThis is an AI-generated summary of ${topic}.\n\n## Key Concepts\n- Concept 1: The foundation of ${topic} is critical to understand before diving deeper.\n- Concept 2: Advanced applications require practice and iterative learning.\n\n## Summary\nMastering these concepts will give you a solid understanding and prepare you for subsequent topics.`);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
            <BookOpen size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">AI Notes Generator</h1>
            <p className="text-[var(--text-secondary)] text-xs">Convert any topic into structured study notes</p>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full blur-[80px] opacity-5 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <AnimatedInput 
              label="What do you want to learn about?" 
              placeholder="e.g. Quantum Physics, French Revolution..." 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={isGenerating}
            />
          </div>
          <GlowButton onClick={handleGenerate} disabled={isGenerating || !topic} className="w-full md:w-auto flex items-center gap-2">
            <Sparkles size={16} />
            {isGenerating ? 'Generating...' : 'Generate Notes'}
          </GlowButton>
        </div>
      </div>

      {/* Output */}
      {notes && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-white/[0.02]">
              <span className="text-xs font-medium text-[var(--text-secondary)]">Generated Notes</span>
              <div className="flex gap-1">
                <button onClick={() => alert("Copied to clipboard!")} className="p-2 hover:bg-white/10 rounded-lg text-[var(--text-secondary)] hover:text-white transition-colors"><Copy size={14} /></button>
                <button onClick={() => alert("PDF Export coming soon!")} className="p-2 hover:bg-white/10 rounded-lg text-[var(--text-secondary)] hover:text-white transition-colors"><Download size={14} /></button>
                <button onClick={() => alert("Note saved to your library!")} className="p-2 hover:bg-white/10 rounded-lg text-[var(--text-secondary)] hover:text-white transition-colors"><Save size={14} /></button>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <pre className="whitespace-pre-wrap font-sans bg-transparent border-none p-0 text-sm leading-relaxed text-[var(--text-primary)]">
                {notes}
              </pre>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
