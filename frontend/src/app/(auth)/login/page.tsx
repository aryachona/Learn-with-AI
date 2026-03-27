'use client';
import { useState } from 'react';
import { AnimatedInput } from '@/components/ui/AnimatedInput';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlassCard } from '@/components/ui/GlassCard';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center bg-[var(--bg-secondary)]">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-purple)]/10 via-transparent to-[var(--accent-cyan)]/10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-[var(--accent-purple)] rounded-full blur-[200px] opacity-10 pointer-events-none" />
        
        <div className="relative z-10 p-16 max-w-lg">
          <Link href="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 rounded-full bg-[var(--gradient-main)] flex items-center justify-center font-bold text-white shadow-lg text-sm">AI</div>
            <span className="font-bold text-2xl text-white">Edu<span className="gradient-text">Nova</span></span>
          </Link>
          <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight tracking-tight">Learn smarter,<br /> achieve more.</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed text-lg">Access 6 advanced AI tools designed to accelerate your learning journey and career growth.</p>
          
          <div className="mt-12 flex gap-3">
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-secondary)]">📝 Notes</div>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-secondary)]">🤖 Tutor</div>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-secondary)]">💻 Code</div>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-secondary)]">👔 Interview</div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-full -translate-y-1/2 w-[50rem] h-[50rem] bg-[var(--accent-purple)] rounded-full blur-[200px] opacity-[0.05] pointer-events-none lg:hidden" />
        
        <div className="w-full max-w-[420px] relative z-10">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2 justify-center mb-6">
              <div className="w-8 h-8 rounded-full bg-[var(--gradient-main)] flex items-center justify-center font-bold text-white shadow-lg text-xs">AI</div>
              <span className="font-bold text-xl text-white">Edu<span className="gradient-text">Nova</span></span>
            </Link>
          </div>

          <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-[var(--text-secondary)] text-sm mb-8">Sign in to continue your learning journey.</p>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 text-center text-sm font-medium text-red-200 bg-red-500/10 border border-red-500/20 py-3 px-4 rounded-xl backdrop-blur-sm"
            >
              <span className="flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                {error}
              </span>
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <AnimatedInput 
              label="Email Address" 
              type="email" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
            <AnimatedInput 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
            
            <div className="flex justify-end">
              <Link href="/" className="text-xs text-[var(--text-secondary)] hover:text-white transition-colors">
                Forgot your password?
              </Link>
            </div>

            <GlowButton type="submit" className="w-full mt-6 py-3" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </GlowButton>
          </form>

          <div className="mt-8 text-center text-sm text-[var(--text-secondary)]">
            Don't have an account?{' '}
            <Link href="/signup" className="text-white hover:underline font-medium">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
