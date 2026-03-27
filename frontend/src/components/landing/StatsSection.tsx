"use client";

import { useInView, motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function Counter({ end, suffix = '', label }: { end: number, suffix?: string, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 50);
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 40);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="text-center flex-1 min-w-0">
      <div className="text-3xl md:text-5xl font-bold gradient-text mb-1 tracking-tight">
        {count}{suffix}
      </div>
      <div className="text-[var(--text-secondary)] font-medium uppercase tracking-wider text-xs">{label}</div>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-12 relative overflow-hidden">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="glass-card py-10 px-6 md:px-12 flex flex-wrap items-center justify-around gap-8 relative overflow-hidden"
        >
          {/* Neon dividers */}
          <div className="absolute inset-0 flex items-center justify-around pointer-events-none px-12 hidden md:flex">
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-[var(--accent-purple)]/30 to-transparent" />
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-[var(--accent-cyan)]/30 to-transparent" />
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-[var(--accent-blue)]/30 to-transparent" />
          </div>

          <Counter end={50} suffix="k+" label="Active Students" />
          <Counter end={100} suffix="M+" label="Questions Answered" />
          <Counter end={10} suffix="k+" label="Tests Generated" />
          <Counter end={99} suffix="%" label="Success Rate" />
        </motion.div>
      </div>
    </section>
  );
}
