import { useData } from '../hooks/useData';
import ProjectsSection from '../components/sections/ProjectsSection';

const WorkPage = () => {
  const { data, loading } = useData();

  if (loading || !data) return (
    <main className="min-h-screen pt-32 flex items-center justify-center">
      <div className="animate-pulse text-lg" style={{ color: '#3b3a34' }}>Loading…</div>
    </main>
  );

  return (
    <main className="min-h-screen pt-32 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        <ProjectsSection projectsData={data.projects} />
      </div>
    </main>
  );
};

export default WorkPage;
