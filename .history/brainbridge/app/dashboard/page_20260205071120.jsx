import StatsOverview from '../components/dashboard/StatsOverview';
import ProjectCard from '../components/dashboard/ProjectCard';

const PROJECTS = [
  { id: 1, name: "BrainBridge UI", description: "Design system and component library for the core platform.", status: "Active", tech: ["Next.js", "Tailwind"], image: "/api/placeholder/400/200" },
  { id: 2, name: "API Gateway", description: "Internal routing and authentication layer for enterprise users.", status: "In Progress", tech: ["Node.js", "Redis"], image: "/api/placeholder/400/200" },
  { id: 3, name: "Marketing Site", description: "Public facing landing page and documentation portal.", status: "Idea", tech: ["React", "Framer"], image: "/api/placeholder/400/200" }
];

export default function DashboardPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
      {/* Header Area - Balanced Typography */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-[#08075C]">Welcome, John</h2>
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mt-0.5">Project Overview • Feb 2026</p>
        </div>
        <button className="bg-[#08075C] hover:bg-[#3A38DE] text-white px-4 py-2 rounded-lg font-bold text-[11px] tracking-wide transition-all shadow-sm flex items-center gap-2 w-fit">
          <i className="fa-solid fa-plus text-[10px]"></i>
          NEW PROJECT
        </button>
      </div>

      <StatsOverview />

      <section className="mt-12">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#08075C] border-l-2 border-[#3A38DE] pl-3">
            Recent Activity
          </h3>
          <div className="h-px flex-1 mx-4 bg-gray-100 hidden sm:block"></div>
          <button className="text-[10px] font-bold text-gray-400 hover:text-[#3A38DE] transition-colors">VIEW ALL PROJECTS</button>
        </div>
        
        {/* Responsive Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map(proj => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </section>
    </div>
  );
}