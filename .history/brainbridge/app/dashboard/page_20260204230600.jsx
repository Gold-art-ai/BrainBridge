import StatsOverview from '<div className=""></div>/components/dashboard/StatsOverview';

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* A. Welcome Section */}
      <div className="mb-10">
        <h2 className="text-4xl font-bold text-[#08075C] mb-2">
          Welcome John 👋
        </h2>
        <p className="text-gray-500 font-medium">
          Here’s what’s happening with your projects today.
        </p>
      </div>

      {/* B. Stats Section */}
      <StatsOverview />

      {/* C. Placeholder for Recent Projects */}
      <div className="flex justify-between items-end mb-6">
        <h3 className="text-xl font-bold text-[#08075C]">Recent Projects</h3>
        <button className="text-[#3A38DE] font-bold text-sm hover:underline">View all projects</button>
      </div>
      
      {/* We will build the ProjectCard component next! */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-64 border-2 border-dashed border-gray-200 rounded-[2.5rem] flex items-center justify-center text-gray-400 font-medium italic">
          Project Card list coming here...
        </div>
      </div>
    </div>
  );
}