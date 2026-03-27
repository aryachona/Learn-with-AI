"use client";

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import React from 'react';

const features = [
  { title: 'AI Notes Generator', desc: 'Convert any topic into structured, easy-to-read study notes instantly.', icon: '📝', color: 'from-purple-500 to-pink-500' },
  { title: 'AI Tutor Chatbot', desc: 'Get 24/7 help from an AI tutor that explains complex concepts simply.', icon: '🤖', color: 'from-blue-500 to-cyan-500' },
  { title: 'Question Papers', desc: 'Generate customized practice tests based on your syllabus and difficulty.', icon: '📚', color: 'from-[var(--accent-cyan)] to-teal-500' },
  { title: 'Skill Gap Analyzer', desc: 'Identify your weaknesses and get a personalized learning path.', icon: '🎯', color: 'from-orange-500 to-red-500' },
  { title: 'Coding Assistant', desc: 'Write, debug, and optimize code with real-time AI explanations.', icon: '💻', color: 'from-[var(--accent-purple)] to-purple-800' },
  { title: 'Mock Interviews', desc: 'Practice technical interviews with AI-generated questions and feedback.', icon: '👔', color: 'from-[var(--accent-blue)] to-blue-800' },
];

export function FeaturesSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[var(--bg-primary)]" id="features">
      <div className="container-main relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-16">
          <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight text-white">
            Powerful <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-cyan)] filter drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]">AI Tools</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl font-light leading-relaxed">Everything you need to accelerate your learning and career growth in one platform.</p>
        </motion.div>
      </div>

      {/* Bento Grid */}
      <div className="bento-grid max-w-5xl mx-auto">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <GlassCard className="p-7 md:p-8 relative overflow-hidden group bg-[#030305] border border-white/10 hover:border-[var(--accent-cyan)] transition-all duration-500 h-full">
              <div className={`absolute -right-16 -top-16 w-48 h-48 bg-gradient-to-br ${feature.color} rounded-full blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-2xl mb-5 border-white/10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 bg-[#0a0a0f]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{feature.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{feature.desc}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
}
