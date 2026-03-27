'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GlowButton } from '@/components/ui/GlowButton';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/lib/auth';

export function Navbar() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard') || pathname?.startsWith('/tools') || pathname?.startsWith('/profile');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  if (isDashboard) return null;

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 h-16 glass z-50 flex items-center justify-between px-6 md:px-10 border-b border-white/5 rounded-none backdrop-blur-2xl"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[var(--gradient-main)] flex items-center justify-center font-bold text-white shadow-lg text-xs">
          AI
        </div>
        <Link href="/" className="font-bold text-xl tracking-tight text-white">
          Edu<span className="gradient-text">Nova</span>
        </Link>
      </div>

      {/* Center Nav Links — desktop */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)] absolute left-1/2 -translate-x-1/2">
        <Link href="/" className={`hover:text-white transition-colors ${pathname === '/' ? 'text-white' : ''}`}>Home</Link>
        <Link href="/about" className={`hover:text-white transition-colors ${pathname === '/about' ? 'text-white' : ''}`}>About</Link>
        <Link href="/dashboard" className="hover:text-white transition-colors">Features</Link>
      </div>

      {/* Auth Buttons — desktop */}
      <div className="hidden md:flex items-center gap-4">
        {user ? (
          <Link href="/dashboard">
            <GlowButton className="py-2 px-5 text-sm rounded-xl">
              Dashboard
            </GlowButton>
          </Link>
        ) : (
          <>
            <Link href="/login" className="text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/signup">
              <GlowButton className="py-2 px-5 text-sm rounded-xl">
                Get Started
              </GlowButton>
            </Link>
          </>
        )}
      </div>

      {/* Mobile hamburger */}
      <button 
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden flex flex-col gap-1.5 p-2"
        aria-label="Toggle menu"
      >
        <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
        <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 left-0 right-0 glass border-t border-white/5 p-6 flex flex-col gap-4 md:hidden rounded-none"
        >
          <Link href="/" onClick={() => setMobileOpen(false)} className="text-white font-medium py-2">Home</Link>
          <Link href="/about" onClick={() => setMobileOpen(false)} className="text-[var(--text-secondary)] hover:text-white py-2">About</Link>
          <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="text-[var(--text-secondary)] hover:text-white py-2">Features</Link>
          <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
            {user ? (
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                <GlowButton className="w-full py-3 text-sm rounded-xl">Go to Dashboard</GlowButton>
              </Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="text-[var(--text-secondary)] hover:text-white py-2 text-center">Sign In</Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)}>
                  <GlowButton className="w-full py-3 text-sm rounded-xl">Get Started</GlowButton>
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
