"use client";
import React, { useState } from 'react';
import StatsOverview from '../components/dashboard/StatsOverview';
import ProjectCard from '../components/dashboard/ProjectCard';
import NewProjectModal from '../components/projects/NewProjectModal';

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState([
    { 
      id: 1, 
      name: "BrainBridge UI", 
      description: "Design system and component library for the core platform.", 
      status: "Active", 
      tech: ["Next.js", "Tailwind"], 
      image: null 
    },
    { 
      id: 2, 
      name: "API Gateway", 
      description: "Internal routing and authentication layer for enterprise users.", 
      status: "In Progress", 
      tech: ["Node.js", "Redis"], 
      image: null 
    }
  ]);

  const addProject = (newProj) => {
    setProjects((prev) => [
      { ...newProj, id: Date.now() }, // Assign a temporary unique ID
      ...prev
    ]);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-[#08075C]">Welcome, John</h2>
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mt-0.5">Project Overview • Feb 2026</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#08075C] hover:bg-[#3A38DE] text-white px-4 py-2 rounded-lg font-bold text-[11px] tracking-wide transition-all shadow-sm flex items-center gap-2 w-fit"
        >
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
          <button className="text-[10px] font-bold text-gray-400 hover:text-[#3A38DE] transition-colors uppercase tracking-widest">View All</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map(proj => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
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