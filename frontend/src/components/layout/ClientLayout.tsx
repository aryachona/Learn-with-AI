'use client';
import { usePathname, useRouter } from 'next/navigation';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';
import { AuthProvider, useAuth } from '@/lib/auth';
import React, { useEffect } from 'react';

function AuthGuard({ children, isDashboard }: { children: React.ReactNode; isDashboard: boolean }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user && isDashboard) {
      router.push('/login');
    }
  }, [loading, user, isDashboard, router]);

  if (isDashboard && loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-white/10 border-t-[var(--accent-purple)] rounded-full animate-spin mb-4" />
        <div className="text-sm font-medium tracking-widest text-[var(--text-secondary)] uppercase">Authenticating</div>
      </div>
    );
  }

  // Prevent flash of unauthenticated dashboard before redirect finishes
  if (isDashboard && !user) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-white/10 border-t-[var(--accent-cyan)] rounded-full animate-spin mb-4" />
        <div className="text-sm font-medium tracking-widest text-[var(--text-secondary)] uppercase">Redirecting to Login</div>
      </div>
    );
  }

  return <>{children}</>;
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard') || pathname?.startsWith('/tools') || pathname?.startsWith('/profile');
  const isAuth = pathname?.startsWith('/login') || pathname?.startsWith('/signup');

  return (
    <AuthProvider>
      <AuthGuard isDashboard={isDashboard}>
        {!isDashboard && !isAuth && <Navbar />}

        {isDashboard ? (
          <div className="flex w-full min-h-screen relative bg-[#000000] overflow-hidden">
            <Sidebar />
            <main className="flex-1 min-w-0 p-5 pt-20 lg:p-10 lg:pt-10 h-screen overflow-y-auto relative scroll-smooth">
              {/* Ambient Background Glows */}
              <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[180px] pointer-events-none" />
              
              <PageTransition>
                <div className="max-w-[1600px] mx-auto w-full relative z-10 pb-16">
                  {children}
                </div>
              </PageTransition>
            </main>
          </div>
        ) : (
          <>
            <main className="min-h-screen pt-16 bg-[#000000]">
              <PageTransition>{children}</PageTransition>
            </main>
            {!isAuth && <Footer />}
          </>
        )}
      </AuthGuard>
    </AuthProvider>
  );
}
