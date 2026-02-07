import StatsOverview from '../components/dashboard/StatsOverview';
import ProjectCard from '../components/dashboard/ProjectCard';

const RECENT_PROJECTS = [
  {
    id: 1,
    name: "BrainBridge UI",
    description: "Developing the premium dashboard interface with Next.js and Tailwind.",
    status: "In Progress",
    tech: ["Next.js", "React", "Framer Motion"]
  },
  {
    id: 2,
    name: "Enterprise Bridge",
    description: "Module for connecting independent creators with corporate partners.",
    status: "Idea",
    tech: ["Node.js", "PostgreSQL", "Auth0"]
  }
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* A. Welcome Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-[#08075C] mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Welcome John Doe!
          </h2>
          <p className="text-gray-500 font-medium">
            Here’s what’s happening with your projects today.
          </p>
        </div>
        <button className="bg-[#08075C] text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:shadow-blue-200 transition-all flex items-center gap-2 w-fit">
          <i className="fa-solid fa-plus"></i>
          New Project
        </button>
      </div>

      {/* B. Stats Section */}
      <StatsOverview />

      {/* C. Projects Header */}
      <div className="flex justify-between items-end mb-6">
        <h3 className="text-xl font-bold text-[#08075C] flex items-center gap-2">
          <i className="fa-solid fa-chart-line text-[#3A38DE]"></i>
          Recent Projects
        </h3>
        <button className="text-[#3A38DE] font-bold text-sm hover:underline">View all</button>
      </div>
      
      {/* D. Project Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {RECENT_PROJECTS.map(proj => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </div>
    </div>
  );
}