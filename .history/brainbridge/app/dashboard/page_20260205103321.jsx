"use client";
import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import StatsOverview from '../components/dashboard/StatsOverview';
import ProjectCard from '../components/dashboard/ProjectCard';
import NewProjectModal from '../components/projects/NewProjectModal';

export default function DashboardPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // --- Search & Filter State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Web App', 'Mobile', 'AI/ML', 'Design', 'Blockchain'];

  const [projects, setProjects] = useState([
    { 
      id: "1", 
      name: "BrainBridge UI", 
      description: "Design system and component library for the core platform.", 
      status: "Active", 
      category: "Design",
      tech: ["Next.js", "Tailwind"], 
      image: null 
    },
    { 
      id: "2", 
      name: "API Gateway", 
      description: "Internal routing and authentication layer for enterprise users.", 
      status: "In Progress", 
      category: "Web App",
      tech: ["Node.js", "Redis"], 
      image: null 
    }
  ]);

  // --- Search/Filter Logic ---
  const filteredProjects = useMemo(() => {
    return projects.filter((proj) => {
      const matchesSearch = proj.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            proj.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || proj.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, projects]);

  const addProject = (newProj) => {
    const id = Date.now().toString();
    const projectWithId = { ...newProj, id };

    // 1. Update state
    setProjects((prev) => [projectWithId, ...prev]);

    // 2. Redirect to the Project Detail Page
    router.push(`/projects/${id}`);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-[#08075C]">Welcome, John</h2>
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mt-0.5">Project Overview • Feb 2026</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#08075C] hover:bg-[#3A38DE] text-white px-4 py-2.5 rounded-xl font-black text-[10px] tracking-widest transition-all shadow-lg shadow-blue-900/10 flex items-center gap-2 w-fit uppercase"
        >
          <i className="fa-solid fa-plus text-[10px]"></i>
          New Project
        </button>
      </div>

      <StatsOverview />

      {/* --- Search & Filter UI --- */}
      <div className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full md:w-80">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-xs"></i>
          <input 
            type="text"
            placeholder="Search Tech or Names..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-xl py-2.5 pl-10 pr-4 text-xs font-bold text-[#08075C] outline-none focus:ring-1 focus:ring-[#3A38DE] transition-all"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-1 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === cat 
                ? 'bg-[#3A38DE] text-white shadow-md' 
                : 'bg-white text-gray-400 hover:text-[#08075C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <section className="mt-8">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#08075C] border-l-2 border-[#3A38DE] pl-3">
            {activeCategory} Projects ({filteredProjects.length})
          </h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(proj => (
              <ProjectCard key={proj.id} project={proj} />
            ))
          ) : (
            <div className="col-span-full py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-center">
              <i className="fa-solid fa-inbox text-gray-200 text-3xl mb-3"></i>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">No Matches Found</p>
            </div>
          )}
        </div>
      </section>

      <NewProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddProject={addProject}
      />
    </div>
  );
}