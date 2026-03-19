import { useData } from '../hooks/useData';
import HeroSection from '../components/sections/HeroSection';
import TechStackSection from '../components/sections/TechStackSection';

const HomeOverview = () => {
  const { data, loading } = useData();

  if (loading || !data) return (
    <main className="min-h-screen pt-20 flex items-center justify-center">
      <div className="animate-pulse text-lg" style={{ color: '#3b3a34' }}>Loading…</div>
    </main>
  );

  return (
    <main className="min-h-screen pt-20">
      <HeroSection heroData={data.hero} />
      <div className="max-w-6xl mx-auto px-6 pb-32">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border/40 to-transparent mb-24"></div>
        <TechStackSection techStackData={data.techStack} />
      </div>
    </main>
  );
};

export default HomeOverview;
