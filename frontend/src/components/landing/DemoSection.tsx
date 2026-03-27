"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';

const tabs = [
  { id: 'notes', label: 'AI Notes', icon: '📝' },
  { id: 'chat', label: 'Tutor Chat', icon: '🤖' },
  { id: 'interview', label: 'Mock Interview', icon: '🎙️' },
];

export function DemoSection() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-[var(--bg-primary)]" id="demo">
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gradient-to-br from-[var(--accent-purple)] to-transparent rounded-full blur-[150px] opacity-[0.05] pointer-events-none" />
      
      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-start">
          {/* Left — Heading + Controls */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-white">
              See It In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-purple)] via-[var(--accent-blue)] to-[var(--accent-cyan)]">Action</span>
            </h2>
            <p className="text-[var(--text-secondary)] font-light mb-8 leading-relaxed">Interactive previews of our most popular AI tools.</p>

            <div className="flex flex-row lg:flex-col gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-5 py-3 rounded-xl font-medium transition-all duration-300 text-left w-full text-sm ${
                    activeTab === tab.id 
                      ? 'bg-white/10 text-white shadow-[0_0_20px_rgba(139,92,246,0.2)] border border-white/20' 
                      : 'text-[var(--text-secondary)] hover:text-white glass border-transparent hover:border-white/10'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right — Demo Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard className="h-[420px] flex flex-col overflow-hidden relative border-white/10 shadow-2xl bg-[#0a0a0f]/80 backdrop-blur-3xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
              <div className="absolute top-0 right-1/4 w-64 h-64 bg-[var(--accent-blue)] rounded-full blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" />

              <div className="h-11 bg-black/50 border-b border-white/10 flex items-center px-5 gap-3 relative z-10">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/90 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/90 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                  <div className="w-3 h-3 rounded-full bg-green-500/90 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                </div>
                <div className="mx-auto text-xs text-[var(--text-secondary)] font-mono tracking-wider">demo.edunova.ai</div>
                <div className="w-16" />
              </div>
              
              <div className="flex-1 p-8 relative flex items-center justify-center z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="text-center w-full max-w-2xl"
                  >
                    {activeTab === 'notes' && (
                      <div className="text-[var(--text-secondary)]">
                        <div className="text-5xl mb-6">📝</div>
                        <h3 className="text-xl text-white font-bold mb-6 tracking-tight">Generating structured active-recall study notes...</h3>
                        <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                          <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: "100%" }} 
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-cyan)] shadow-[0_0_20px_rgba(6,182,212,0.6)]" 
                          />
                        </div>
                      </div>
                    )}
                    {activeTab === 'chat' && (
                      <div className="flex flex-col gap-5 w-full max-w-xl mx-auto">
                        <div className="self-end bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-blue)] border border-white/10 px-5 py-3 rounded-2xl rounded-tr-sm text-white text-sm shadow-lg">
                          Can you explain quantum entanglement simply?
                        </div>
                        <div className="self-start glass px-5 py-4 rounded-2xl rounded-tl-sm text-sm text-[var(--text-primary)] flex gap-4 items-center w-4/5 shadow-lg border-white/5 bg-white/5">
                          <div className="flex space-x-2">
                            <motion.div animate={{y: [0, -6, 0]}} transition={{duration:0.6, repeat: Infinity, delay: 0}} className="w-2 h-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                            <motion.div animate={{y: [0, -6, 0]}} transition={{duration:0.6, repeat: Infinity, delay: 0.2}} className="w-2 h-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                            <motion.div animate={{y: [0, -6, 0]}} transition={{duration:0.6, repeat: Infinity, delay: 0.4}} className="w-2 h-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === 'interview' && (
                      <div className="text-[var(--text-secondary)]">
                        <div className="text-5xl mb-6 text-[var(--accent-cyan)] drop-shadow-[0_0_20px_rgba(34,211,238,0.4)]">🎙️</div>
                        <h3 className="text-xl text-white font-medium mb-6 leading-relaxed italic">"Can you describe a time you optimized a slow React component?"</h3>
                        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" /> Listening to answer...
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
