'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { 
  BarChart3, BookOpen, MessageSquare, FileText, 
  Target, Code2, BrainCircuit, UserCog, LogOut, ChevronLeft, Menu, X
} from 'lucide-react';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/tools/notes', label: 'AI Notes', icon: BookOpen },
  { href: '/tools/chatbot', label: 'Tutor Chat', icon: MessageSquare },
  { href: '/tools/practice', label: 'Practice Tests', icon: FileText },
  { href: '/tools/skills', label: 'Skill Analysis', icon: Target },
  { href: '/tools/code', label: 'Code Assist', icon: Code2 },
  { href: '/tools/interview', label: 'Mock Interview', icon: BrainCircuit },
  { href: '/profile', label: 'Account Profile', icon: UserCog },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Auto-collapse on smaller desktop screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && window.innerWidth < 1280) setCollapsed(true);
      else if (window.innerWidth >= 1280) setCollapsed(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const SidebarContent = ({ isMobile = false }) => (
    <div className={cn("flex flex-col h-full bg-[#030303]", collapsed && !isMobile ? 'items-center' : '')}>
      {/* Header / Brand */}
      <Link href="/" className={cn("shrink-0 flex items-center pt-8 pb-10", collapsed && !isMobile ? "justify-center px-0 gap-0" : "px-6 gap-3")}>
        <div className="w-9 h-9 rounded-xl bg-[var(--gradient-main)] flex items-center justify-center font-bold text-white shadow-[0_0_20px_rgba(192,132,252,0.3)] text-sm tracking-tighter shrink-0 z-10 transition-transform hover:scale-105">
          EN
        </div>
        {(!collapsed || isMobile) && (
          <span className="font-extrabold text-xl tracking-tight text-white whitespace-nowrap">
            Edu<span className="text-[var(--text-secondary)] font-light">Nova</span>
          </span>
        )}
      </Link>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-4 space-y-1.5 scrollbar-hide py-2">
        <div className={cn("text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-[0.2em] mb-4 mt-2 whitespace-nowrap", collapsed && !isMobile ? "hidden" : "px-3")}>
          Menu
        </div>
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== '/dashboard' && pathname?.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center px-3 py-3 rounded-2xl transition-all duration-300 group relative truncate",
                collapsed && !isMobile ? "justify-center w-12 h-12 mx-auto" : "gap-3.5",
                isActive
                  ? "bg-white/10 text-white shadow-sm"
                  : "text-[var(--text-secondary)] hover:bg-white/[0.04] hover:text-white"
              )}
            >
              {isActive && (!collapsed || isMobile) && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-[var(--accent-cyan)] shadow-[0_0_8px_rgba(45,212,191,0.6)]" />
              )}
              <link.icon 
                size={18} 
                strokeWidth={isActive ? 2.5 : 2} 
                className={cn("shrink-0 transition-colors", isActive ? "text-[var(--accent-cyan)]" : "group-hover:text-white")} 
              />
              {(!collapsed || isMobile) && <span className="font-medium text-[13px] tracking-wide truncate">{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User Profile & Logout Box */}
      <div className="shrink-0 p-4 mt-auto">
        <div className={cn(
          "bg-[#0a0a0f] rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center",
          collapsed && !isMobile ? "p-2 min-h-[50px]" : "p-4"
        )}>
          {(!collapsed || isMobile) && (
            <div className="w-full flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex flex-col items-center justify-center font-bold text-white shrink-0 shadow-inner">
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="min-w-0 flex flex-col justify-center flex-1">
                <div className="text-[13px] font-bold text-white truncate leading-tight tracking-wide">{user?.name || 'Student'}</div>
                <div className="text-[11px] text-[var(--text-secondary)] truncate leading-tight mt-0.5">{user?.email || 'student@edunova.ai'}</div>
              </div>
            </div>
          )}
          
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center text-[13px] font-medium text-[var(--text-secondary)] hover:text-red-400 transition-colors rounded-xl hover:bg-red-500/10",
              collapsed && !isMobile ? "justify-center p-3 w-10 h-10 mx-auto" : "px-3 py-2.5 w-full gap-2.5 justify-center"
            )}
            title="Sign Out"
          >
            <LogOut size={16} strokeWidth={2.5} className="shrink-0" />
            {(!collapsed || isMobile) && <span className="truncate">Sign Out</span>}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-[18px] left-[18px] z-50 p-2.5 bg-[#050511]/80 backdrop-blur-xl rounded-xl border border-white/10 text-white shadow-xl"
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[280px] h-full bg-[#030303] shadow-2xl flex flex-col z-10 animate-in slide-in-from-left-full">
            <button 
              onClick={() => setMobileOpen(false)}
              className="absolute top-[18px] right-4 p-2 text-white/50 hover:text-white z-50 bg-black/20 rounded-lg backdrop-blur-md"
            >
              <X size={20} />
            </button>
            <SidebarContent isMobile={true} />
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:block sticky top-0 h-screen shrink-0 bg-[#030303] border-r border-white/5 transition-all duration-500 relative",
        collapsed ? "w-[88px]" : "w-[280px]"
      )}>
        <SidebarContent isMobile={false} />
        
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3.5 top-10 w-7 h-7 rounded-full bg-[#0a0a0f] border border-white/10 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:border-white/20 transition-all shadow-2xl z-20"
        >
          <ChevronLeft size={14} strokeWidth={3} className={cn("transition-transform duration-500", collapsed && "rotate-180")} />
        </button>
      </aside>
    </>
  );
}
