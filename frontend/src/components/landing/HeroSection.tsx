"use client";

import { motion } from 'framer-motion';
import { GlowButton } from '@/components/ui/GlowButton';
import Link from 'next/link';
import React from 'react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-[var(--accent-purple)] rounded-full blur-[200px] mix-blend-screen pointer-events-none opacity-40 translate-x-1/3 -translate-y-1/3" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-0 w-[60rem] h-[60rem] bg-[var(--accent-cyan)] rounded-full blur-[250px] mix-blend-screen pointer-events-none opacity-30 -translate-x-1/3 translate-y-1/3" 
      />

      <div className="container-main relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 glass bg-white/5 backdrop-blur-md">
              <span className="text-xs font-bold tracking-wider uppercase text-white/90">
                <span className="text-[var(--accent-cyan)] mr-2">✦</span>
                The Next Generation of Learning
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Learn Smarter <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-blue)] to-[var(--accent-purple)] filter drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                With AI.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-10 max-w-lg font-light leading-relaxed">
              Analyze your skills, generate perfect notes, and prepare for your dream career with our suite of <strong className="text-white font-medium">6 advanced AI learning tools.</strong>
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Link href="/signup">
                <GlowButton className="text-lg px-8 py-4 w-full sm:w-auto shadow-[0_0_40px_rgba(139,92,246,0.5)]">
                  Start Learning for Free
                </GlowButton>
              </Link>
              <Link href="#demo">
                <button className="text-lg px-8 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all font-medium w-full sm:w-auto text-white backdrop-blur-lg">
                  View Demo
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Right — Floating Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-cyan)] rounded-3xl blur-[60px] opacity-20" />
              
              {/* Main visual card */}
              <div className="glass-card p-8 relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-auto text-xs text-[var(--text-secondary)] font-mono">edunova.ai</span>
                </div>

                {/* Simulated AI output */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">AI</div>
                    <span className="text-sm text-[var(--text-secondary)]">Generating study notes...</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <div className="h-3 w-3/4 bg-white/10 rounded mb-3" />
                    <div className="h-3 w-full bg-white/5 rounded mb-3" />
                    <div className="h-3 w-5/6 bg-white/5 rounded mb-3" />
                    <div className="h-3 w-2/3 bg-white/5 rounded" />
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs text-purple-300">📝 Notes</div>
                    <div className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300">🤖 Tutor</div>
                    <div className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300">💻 Code</div>
                  </div>
                  <motion.div
                    className="h-1.5 rounded-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-cyan)]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
