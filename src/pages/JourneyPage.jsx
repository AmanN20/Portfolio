import { useData } from '../hooks/useData';
import JourneySection from '../components/sections/JourneySection';
import EducationSection from '../components/sections/EducationSection';

const JourneyPage = () => {
  const { data, loading } = useData();

  if (loading || !data) return (
    <main className="min-h-screen pt-32 flex items-center justify-center">
      <div className="animate-pulse text-lg" style={{ color: '#3b3a34' }}>Loading…</div>
    </main>
  );

  return (
    <main className="min-h-screen pt-32 pb-32">
      <div className="max-w-6xl mx-auto px-6 space-y-24">
        <JourneySection journeyData={data.journey} />
        
        {/* Subtle Gradient Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border/40 to-transparent my-16"></div>

        <EducationSection 
          educationData={data.education} 
          experienceData={data.experience} 
        />
      </div>
    </main>
  );
};

export default JourneyPage;
