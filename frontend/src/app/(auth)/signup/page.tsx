'use client';
import { useState } from 'react';
import { AnimatedInput } from '@/components/ui/AnimatedInput';
import { GlowButton } from '@/components/ui/GlowButton';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(name, email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center bg-[var(--bg-secondary)]">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-cyan)]/10 via-transparent to-[var(--accent-blue)]/10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-[var(--accent-cyan)] rounded-full blur-[200px] opacity-10 pointer-events-none" />
        
        <div className="relative z-10 p-16 max-w-lg">
          <Link href="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 rounded-full bg-[var(--gradient-main)] flex items-center justify-center font-bold text-white shadow-lg text-sm">AI</div>
            <span className="font-bold text-2xl text-white">Edu<span className="gradient-text">Nova</span></span>
          </Link>
          <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight tracking-tight">Join the AI<br />learning revolution.</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed text-lg">Create your free account and start mastering any subject with personalized AI tools.</p>
          
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 text-xs">✓</div>
              <span>Free access to all 6 AI tools</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 text-xs">✓</div>
              <span>Personalized learning paths</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 text-xs">✓</div>
              <span>Track your progress and skills</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] rounded-full blur-[200px] opacity-[0.05] pointer-events-none lg:hidden" />
        
        <div className="w-full max-w-[420px] relative z-10">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2 justify-center mb-6">
              <div className="w-8 h-8 rounded-full bg-[var(--gradient-main)] flex items-center justify-center font-bold text-white shadow-lg text-xs">AI</div>
              <span className="font-bold text-xl text-white">Edu<span className="gradient-text">Nova</span></span>
            </Link>
          </div>

          <h1 className="text-2xl font-bold text-white mb-2">Create an Account</h1>
          <p className="text-[var(--text-secondary)] text-sm mb-8">Join the AI learning revolution.</p>

          {error && <div className="mb-4 text-center text-sm font-medium text-red-400 bg-red-400/10 py-2.5 px-4 rounded-xl border border-red-500/20">{error}</div>}

          <form onSubmit={handleSignup} className="space-y-4">
            <AnimatedInput 
              label="Full Name" 
              type="text" 
              placeholder="John Doe" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
            />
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

            <GlowButton type="submit" className="w-full mt-6 py-3" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </GlowButton>
          </form>

          <div className="mt-8 text-center text-sm text-[var(--text-secondary)]">
            Already have an account?{' '}
            <Link href="/login" className="text-white hover:underline font-medium">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
