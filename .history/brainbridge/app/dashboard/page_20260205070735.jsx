import StatsOverview from '../components/dashboard/StatsOverview';
import ProjectCard from '../components/dashboard/ProjectCard';

// Sample data with more items to fill the 3-column grid
const RECENT_PROJECTS = [
  { id: 1, name: "BrainBridge UI", description: "Design system and component library.", status: "In Progress", tech: ["Next.js", "Tailwind"] },
  { id: 2, name: "Enterprise Bridge", description: "B2B partnership management module.", status: "Idea", tech: ["Node.js", "PostgreSQL"] },
  { id: 3, name: "Alpha Connect", description: "Real-time networking protocol.", status: "Review", tech: ["WebSockets", "Go"] }
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#08075C]">Welcome Mandy!</h2>
          <p className="text-gray-400 text-sm font-medium mt-1">Here is your innovation overview for today.</p>
        </div>
        <button className="bg-[#3A38DE] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-blue-100 hover:translate-y-[-1px] transition-all flex items-center gap-2">
          <i className="fa-solid fa-plus"></i>
          CREATE PROJECT
        </button>
      </div>

      <StatsOverview />

      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-[#08075C] flex items-center gap-2">
            <span className="w-1 h-4 bg-[#3A38DE] rounded-full"></span>
            Recent Projects
          </h3>
          <button className="text-[11px] font-bold text-gray-400 hover:text-[#3A38DE] transition-colors">VIEW ALL</button>
        </div>
        
        {/* UPDATED TO 3 COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RECENT_PROJECTS.map(proj => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </section>
    </div>
  );
}