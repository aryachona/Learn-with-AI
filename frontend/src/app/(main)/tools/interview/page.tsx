'use client';
import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Mic, Square, PlayCircle, CheckCircle } from 'lucide-react';

export default function MockInterviewPage() {
  const [isStarted, setIsStarted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const handleStart = () => setIsStarted(true);
  
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setShowFeedback(true);
    } else {
      setIsRecording(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg">
          <BrainCircuit size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Mock Interview</h1>
          <p className="text-[var(--text-secondary)] text-xs">Practice with real-time AI feedback</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isStarted ? (
          <motion.div key="setup" initial={{opacity:0, y: 20}} animate={{opacity:1, y: 0}} exit={{opacity:0, y:-20}}>
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 md:p-12 text-center max-w-xl mx-auto">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl border border-pink-500/10">
                👨‍💼
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Frontend Developer Interview</h2>
              <p className="text-[var(--text-secondary)] text-sm mb-8 leading-relaxed">3 technical questions and 1 behavioral question. Make sure your microphone is enabled.</p>
              <GlowButton onClick={handleStart} className="px-8 py-3 w-full">Begin Interview</GlowButton>
            </div>
          </motion.div>
        ) : !showFeedback ? (
          <motion.div key="interview" initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}}>
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-48 h-48 bg-blue-500 rounded-full blur-[100px] opacity-5 pointer-events-none" />
              <div className="relative z-10">
                <div className="text-xs text-[var(--text-secondary)] font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] animate-pulse" />
                  Question 1 of 4
                </div>
                <p className="text-lg md:text-xl text-white font-medium mb-8 leading-relaxed">
                  "Can you explain the difference between client-side rendering and server-side rendering in modern web applications?"
                </p>
                
                <div className="flex flex-col items-center justify-center py-8 bg-white/[0.02] rounded-xl border border-white/5">
                  {isRecording ? (
                    <div className="flex items-center flex-col gap-4">
                      <div className="flex gap-1.5 h-10 items-end">
                        <motion.div animate={{height: ["20%", "100%", "20%"]}} transition={{duration: 0.5, repeat: Infinity}} className="w-1.5 bg-red-500 rounded-full" />
                        <motion.div animate={{height: ["40%", "80%", "40%"]}} transition={{duration: 0.6, repeat: Infinity}} className="w-1.5 bg-red-400 rounded-full" />
                        <motion.div animate={{height: ["60%", "100%", "60%"]}} transition={{duration: 0.4, repeat: Infinity}} className="w-1.5 bg-red-600 rounded-full" />
                        <motion.div animate={{height: ["30%", "70%", "30%"]}} transition={{duration: 0.7, repeat: Infinity}} className="w-1.5 bg-red-500 rounded-full" />
                      </div>
                      <span className="text-red-400 animate-pulse text-sm font-medium">Recording...</span>
                    </div>
                  ) : (
                    <div className="text-[var(--text-secondary)] flex flex-col items-center gap-2">
                      <Mic size={28} className="opacity-40" />
                      <span className="text-xs">Click below to start</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex justify-center">
                  <button 
                    onClick={toggleRecording}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all text-sm ${
                      isRecording 
                        ? 'bg-white text-red-500 hover:bg-gray-100' 
                        : 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:scale-105 shadow-lg'
                    }`}
                  >
                    {isRecording ? <><Square size={16}/> Stop Recording</> : <><Mic size={16}/> Start Recording</>}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="feedback" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>
            <div className="rounded-2xl border border-green-500/20 bg-white/[0.02] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-500/10 text-green-400 rounded-xl flex items-center justify-center">
                  <CheckCircle size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Answer Evaluated!</h2>
                  <p className="text-xs text-[var(--text-secondary)]">AI analysis of your response</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div className="rounded-xl border border-green-500/10 bg-green-500/[0.03] p-5 space-y-3">
                   <h3 className="font-bold text-green-400 text-sm">Strengths</h3>
                   <ul className="space-y-2 text-sm text-white/80">
                     <li className="flex items-start gap-2"><span className="text-green-400 mt-0.5">✓</span> Good definition of SSR SEO benefits.</li>
                     <li className="flex items-start gap-2"><span className="text-green-400 mt-0.5">✓</span> Clear tone and confident speaking speed.</li>
                   </ul>
                 </div>
                 <div className="rounded-xl border border-orange-500/10 bg-orange-500/[0.03] p-5 space-y-3">
                   <h3 className="font-bold text-orange-400 text-sm">Areas to Improve</h3>
                   <ul className="space-y-2 text-sm text-white/80">
                     <li className="flex items-start gap-2"><span className="text-orange-400 mt-0.5">!</span> Missed mentioning Next.js Hydration process.</li>
                     <li className="flex items-start gap-2"><span className="text-orange-400 mt-0.5">!</span> Could briefly mention TTFB metrics.</li>
                   </ul>
                 </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/5 flex justify-end">
                <GlowButton onClick={() => setShowFeedback(false)} className="px-6 py-2.5 text-sm">Next Question <PlayCircle className="inline ml-2" size={16}/></GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
