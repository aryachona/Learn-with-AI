import Link from 'next/link';
import { GlowButton } from '@/components/ui/GlowButton';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)] rounded-full blur-[120px] opacity-20 pointer-events-none" />
        
        <h1 className="text-8xl md:text-9xl font-black gradient-text tracking-tighter mb-4 inline-block">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-[var(--text-secondary)] mb-8 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved to another dimension. Let's get you back on track.
        </p>
        <Link href="/">
          <GlowButton className="px-8 py-3 w-48 mx-auto">Return Home</GlowButton>
        </Link>
      </div>
    </div>
  );
}
