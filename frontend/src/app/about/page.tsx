"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedInput } from '@/components/ui/AnimatedInput';
import { Mail, MapPin } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-32">
        {/* Hero heading — left-aligned */}
        <section className="max-w-4xl pt-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
            Empowering the <span className="gradient-text">Future</span> <br className="hidden md:block"/>of Learning
          </h1>
          <p className="text-xl text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
            EduNova was founded with a single mission: to make world-class, personalized education accessible to everyone through the power of Artificial Intelligence.
          </p>
        </section>

        {/* Vision — image left, text right */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-3xl blur-[80px] opacity-20" />
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" alt="Students learning" className="rounded-3xl relative z-10 border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold mb-4 text-white">Our Vision</h2>
            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              We believe that every student learns differently. Traditional one-size-fits-all education models are inefficient. Our AI-driven tools adapt to your unique learning style, identify exactly what you need to focus on, and provide instant, accurate guidance 24/7.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 glass rounded-xl text-center border-white/10 hover:border-white/20 transition-colors">
                 <div className="text-2xl font-bold text-[var(--accent-cyan)] mb-1">50k+</div>
                 <div className="text-xs text-[var(--text-secondary)] uppercase">Active Learners</div>
               </div>
               <div className="p-4 glass rounded-xl text-center border-white/10 hover:border-white/20 transition-colors">
                 <div className="text-2xl font-bold text-[var(--accent-purple)] mb-1">6</div>
                 <div className="text-xs text-[var(--text-secondary)] uppercase">AI Power Tools</div>
               </div>
            </div>
          </div>
        </section>

        {/* Contact — with alternating bg */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[var(--bg-secondary)] -mx-4 md:-mx-8 px-4 md:px-8 py-16 rounded-3xl">
          <GlassCard className="p-8 md:p-10">
            <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <AnimatedInput label="Your Name" placeholder="John Doe" />
              <AnimatedInput label="Email Address" placeholder="john@example.com" type="email" />
              <div className="space-y-1">
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1 ml-1 cursor-pointer">Message</label>
                <textarea className="input-glass h-32 resize-none w-full" placeholder="How can we help you?" />
              </div>
              <GlowButton type="submit" className="w-full mt-4 py-3">Send Message</GlowButton>
            </form>
          </GlassCard>
          
          <div className="flex flex-col justify-center space-y-8 p-6 md:p-10">
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Get in Touch</h3>
              <p className="text-[var(--text-secondary)] border-b border-white/10 pb-6">Have questions about our platform? We're here to help.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--accent-cyan)] shrink-0"><Mail size={20} /></div>
                <div>
                  <div className="text-sm font-bold text-white">Email Us</div>
                  <div>support@edunova.ai</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--accent-purple)] shrink-0"><MapPin size={20} /></div>
                <div>
                  <div className="text-sm font-bold text-white">Headquarters</div>
                  <div>123 AI Boulevard, Tech District</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
