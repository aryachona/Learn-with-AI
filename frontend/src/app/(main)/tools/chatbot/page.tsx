'use client';
import { useState, useRef, useEffect } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Bot, User } from 'lucide-react';

interface Msg {
  sender: 'ai' | 'user';
  text: string;
}

export default function ChatbotPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([{ sender: 'ai', text: 'Hi there! I am your AI Tutor. What would you like to learn today?' }]);
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'ai', text: 'That is a great question! Based on my knowledge base, the answer is...' }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-6rem)] lg:h-[calc(100vh-5rem)]">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-4 shrink-0">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
          <MessageSquare size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">AI Tutor</h1>
          <p className="text-[var(--text-secondary)] text-xs">24/7 help explaining complex concepts</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col rounded-2xl border border-white/5 bg-white/[0.01] overflow-hidden min-h-0">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((msg, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-white/10'}`}>
                {msg.sender === 'user' ? <User size={14} className="text-white"/> : <Bot size={14} className="text-white"/>}
              </div>
              <div className={`px-4 py-3 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-br from-purple-600/20 to-purple-600/10 border border-purple-500/20 rounded-tr-sm text-white' 
                  : 'bg-white/5 border border-white/5 rounded-tl-sm text-[var(--text-primary)]'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
               <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-white/10">
                 <Bot size={14} className="text-white"/>
               </div>
               <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                 <motion.div animate={{y: [0, -3, 0]}} transition={{repeat: Infinity, duration: 0.6}} className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                 <motion.div animate={{y: [0, -3, 0]}} transition={{repeat: Infinity, duration: 0.6, delay: 0.2}} className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                 <motion.div animate={{y: [0, -3, 0]}} transition={{repeat: Infinity, duration: 0.6, delay: 0.4}} className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
               </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="shrink-0 p-3 md:p-4 border-t border-white/5 bg-white/[0.02]">
          <div className="relative flex items-center">
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white outline-none focus:border-[var(--accent-blue)] transition-colors placeholder:text-[var(--text-secondary)]"
              placeholder="Ask your tutor anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={!input.trim() || isTyping} className="absolute right-2 p-2 bg-[var(--accent-blue)] hover:bg-blue-600 transition-colors rounded-lg text-white disabled:opacity-30">
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
