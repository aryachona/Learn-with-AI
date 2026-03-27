import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-glass)] relative overflow-hidden bg-[var(--bg-secondary)]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-[var(--gradient-main)] blur-sm opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Edu<span className="gradient-text">Nova</span></h2>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs">
              Empowering students with AI-driven learning tools. Learn smarter, achieve more.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
              <Link href="/" className="hover:text-white transition-colors w-fit">Home</Link>
              <Link href="/about" className="hover:text-white transition-colors w-fit">About</Link>
              <Link href="/signup" className="hover:text-white transition-colors w-fit">Get Started</Link>
              <Link href="/login" className="hover:text-white transition-colors w-fit">Sign In</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Legal</h3>
            <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
              <Link href="/" className="hover:text-white transition-colors w-fit">Privacy Policy</Link>
              <Link href="/" className="hover:text-white transition-colors w-fit">Terms of Service</Link>
              <Link href="/" className="hover:text-white transition-colors w-fit">Contact</Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--text-secondary)]">© 2026 EduNova. All rights reserved.</p>
          <div className="flex gap-4 text-[var(--text-secondary)]">
            <Link href="/" className="hover:text-white transition-colors text-sm">Twitter</Link>
            <Link href="/" className="hover:text-white transition-colors text-sm">GitHub</Link>
            <Link href="/" className="hover:text-white transition-colors text-sm">Discord</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
