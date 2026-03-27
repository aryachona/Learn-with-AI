'use client';
import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { motion } from 'framer-motion';
import { Code2, Wand2, Bug, Zap } from 'lucide-react';

export default function CodingAssistantPage() {
  const [code, setCode] = useState('function calculateSum(a, b) {\n  return a + b;\n}');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState('');

  const handleAction = (type: string) => {
    if (!code.trim()) return;
    setIsProcessing(true);
    setResult('');

    setTimeout(() => {
      if (type === 'debug') {
        setResult('🔍 No syntax errors found. The function looks solid, but lacks type checking. Consider using TypeScript.');
      } else if (type === 'optimize') {
        setResult('⚡ The current implementation is O(1) time complexity. No further algorithm optimization needed. You could convert it to an arrow function for brevity:\n\nconst calculateSum = (a, b) => a + b;');
      } else {
        setResult('💡 This function takes two parameters `a` and `b`, and returns their sum. It is a pure function.');
      }
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-6rem)] lg:h-[calc(100vh-5rem)]">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-4 shrink-0">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg">
          <Code2 size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Code Assistant</h1>
          <p className="text-[var(--text-secondary)] text-xs">Write, debug, and optimize code with AI</p>
        </div>
      </div>

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        {/* Code Panel */}
        <div className="flex flex-col rounded-2xl border border-white/5 overflow-hidden bg-white/[0.01]">
          <div className="h-10 bg-white/[0.03] border-b border-white/5 flex items-center px-4 justify-between">
            <div className="text-xs text-[var(--text-secondary)] font-mono">editor.js</div>
            <div className="flex gap-3">
              <button onClick={() => handleAction('explain')} disabled={isProcessing} className="text-xs flex items-center gap-1 text-[var(--text-secondary)] hover:text-white transition-colors disabled:opacity-30"><Wand2 size={12} /> Explain</button>
              <button onClick={() => handleAction('debug')} disabled={isProcessing} className="text-xs flex items-center gap-1 text-[var(--text-secondary)] hover:text-red-400 transition-colors disabled:opacity-30"><Bug size={12} /> Debug</button>
              <button onClick={() => handleAction('optimize')} disabled={isProcessing} className="text-xs flex items-center gap-1 text-[var(--text-secondary)] hover:text-yellow-400 transition-colors disabled:opacity-30"><Zap size={12} /> Optimize</button>
            </div>
          </div>
          <textarea
            className="flex-1 w-full bg-transparent text-gray-300 p-4 font-mono text-sm resize-none outline-none leading-relaxed"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />
        </div>

        {/* Output Panel */}
        <div className="flex flex-col rounded-2xl border border-white/5 overflow-hidden bg-white/[0.01]">
          <div className="h-10 bg-white/[0.03] border-b border-white/5 flex items-center px-4">
            <span className="text-xs text-[var(--text-secondary)]">AI Output</span>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            {isProcessing ? (
              <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)]">
                <div className="w-7 h-7 border-[3px] border-[var(--accent-purple)] border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-xs animate-pulse">Analyzing code structure...</p>
              </div>
            ) : result ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="whitespace-pre-wrap text-sm text-[var(--text-secondary)] leading-relaxed flex flex-col gap-3">
                  {result.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)] text-center opacity-40">
                <Code2 size={40} className="mb-3 text-indigo-500/50" />
                <p className="text-xs">Enter code and select an action</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
