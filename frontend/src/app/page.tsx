import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { StatsSection } from '@/components/landing/StatsSection';
import { DemoSection } from '@/components/landing/DemoSection';
import { TestimonialSection } from '@/components/landing/TestimonialSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <DemoSection />
      <TestimonialSection />
    </div>
  );
}
