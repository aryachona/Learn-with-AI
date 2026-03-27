"use client";

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';

const testimonials = [
  { name: 'Sarah J.', role: 'Computer Science Student', text: 'The mock interviews helped me land my first internship. The AI feedback is incredibly detailed and accurate.' },
  { name: 'David M.', role: 'High School Senior', text: 'Generating practice papers for my AP exams saved me hours of searching. Edunova is a game changer.' },
  { name: 'Elena R.', role: 'Self-taught Developer', text: 'The AI Tutor explains complex concepts better than most YouTube tutorials. 10/10 recommend.' },
];

export function TestimonialSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[var(--bg-primary)]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[30rem] bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-blue)] rounded-full blur-[200px] opacity-[0.06] pointer-events-none" />
      
      <div className="container-main relative z-10">
        {/* Left-aligned heading */}
        <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 relative z-10"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight text-white">Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] filter drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">Students</span></h2>
        <p className="text-lg text-[var(--text-secondary)] font-light max-w-lg">Join thousands of others learning smarter and achieving more.</p>
      </motion.div>

      {/* Staggered 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className={`h-full ${idx === 1 ? 'md:-translate-y-6' : ''}`}
          >
            <GlassCard className="p-8 h-full flex flex-col justify-between hover:bg-[#0a0a0f] border-white/5 hover:border-[var(--accent-blue)] transition-all duration-500 group">
              <div>
                <div className="flex gap-1 text-[var(--accent-cyan)] mb-5 text-lg">
                  {'★★★★★'}
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed italic text-sm mb-8">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-cyan)] group-hover:scale-110 transition-transform duration-500">
                  <div className="w-full h-full rounded-full bg-[#0a0a0f]" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-[var(--text-secondary)]">{t.role}</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
      
      {/* CTA */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-20 text-center relative z-10"
      >
         <div className="inline-block p-[1px] rounded-[2rem] bg-gradient-to-r from-[var(--accent-purple)] via-[var(--accent-cyan)] to-[var(--accent-blue)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-shadow duration-500">
             <div className="glass px-10 py-10 rounded-[2rem] text-center bg-[#030305]/90 backdrop-blur-2xl">
                 <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-6 tracking-tight">Ready to accelerate your career?</h3>
                 <a href="/signup" className="inline-block bg-[var(--gradient-main)] text-white font-bold py-3.5 px-8 text-base rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                     Create Free Account
                 </a>
             </div>
         </div>
        </motion.div>
      </div>
    </section>
  );
}
