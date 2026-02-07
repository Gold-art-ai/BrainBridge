"use client";
import React, { useState, useEffect, useMemo, useRef } from 'react';
import PublicHero from '../components/projects/PublicHero';
import CategoryFilter from '../components/projects/CategoryFilter';
import PublicProjectCard from '../components/projects/PublicProjectCard';
import TechTrends from '../components/projects/TechTrends';
import NewProjectModal from "../components/projects/NewProjectModal"; 
import { Search, Loader2, Plus } from "lucide-react";

export default function PublicDiscoveryPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const observerTarget = useRef(null);

  useEffect(() => {
    const initialData = [
      { id: "p1", name: "Quantum Ledger", description: "Decentralized protocol for high-frequency quantum trading.", creator: "Alex Rivers", category: "FinTech", date: "2 hours ago", tech: ["Rust", "Solidity"], views: "2.4k", likes: "156", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80" },
      { id: "p2", name: "CryptoSec AI", description: "LLM-driven monitoring for global trading groups.", creator: "Sarah Chen", category: "AI / ML", date: "5 hours ago", tech: ["Python", "PyTorch"], views: "1.8k", likes: "312", image: "https://images.unsplash.com/photo-1640161704729-cbe966a08476?auto=format&fit=crop&w=800&q=80" },
      { id: "p3", name: "EcoMesh IoT", description: "Smart city sensor network for carbon tracking.", creator: "Marcus Thorne", category: "IoT", date: "Yesterday", tech: ["C++", "MQTT"], views: "942", likes: "88", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" },
    ];

    const saved = localStorage.getItem("my_projects");
    const userProjects = saved ? JSON.parse(saved).map(p => ({
      ...p,
      // Ensure the category exists so it doesn't disappear when filtering
      category: p.category || 'Web Apps', 
      creator: "You",
      date: "Just now",
      views: "0",
      likes: "0"
    })) : [];

    setProjects([...userProjects, ...initialData]);
  }, []);

  const addProject = (newProj) => {
    const id = Date.now().toString();
    
    // Classifying the project so it matches your Discovery Feed categories
    const projectWithClassification = {
      ...newProj,
      id,
      category: newProj.category || 'Web Apps', // This line ensures it's findable via filters
      creator: "You",
      date: "Just now",
      views: "0",
      likes: "0"
    };

    setProjects(prev => [projectWithClassification, ...prev]);

    const saved = localStorage.getItem("my_projects");
    const currentList = saved ? JSON.parse(saved) : [];
    localStorage.setItem("my_projects", JSON.stringify([newProj, ...currentList]));

    setIsModalOpen(false);
  };

  // Filter Logic - This uses the 'category' property we just ensured exists
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.creator.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Strict matching for categories
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      
      return matchesSearch && matchesCat;
    });
  }, [searchQuery, activeCategory, projects]);

  return (
    <div className="bg-white min-h-screen text-[#101828]">
      <PublicHero project={projects[0]} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <h2 className="text-sm font-semibold text-[#6941C6] mb-2 uppercase tracking-wider">Discovery Feed</h2>
            <h3 className="text-4xl font-bold tracking-tight">Recent Project Nodes</h3>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search resources..."
                value={searchQuery}
                className="w-full bg-white border border-gray-200 rounded-lg py-3 pl-12 pr-4 text-sm focus:border-[#7F56D9] focus:ring-4 focus:ring-[#7F56D9]/5 transition-all outline-none"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#7F56D9] text-white p-3 rounded-lg hover:bg-[#6941C6] transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* Category Bar */}
        <div className="flex items-center gap-4 border-b border-gray-100 pb-6 mb-10 overflow-x-auto no-scrollbar">
          <CategoryFilter active={activeCategory} setActive={setActiveCategory} />
        </div>

        <TechTrends />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mt-16">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(proj => (
              <PublicProjectCard key={proj.id} project={proj} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-gray-400 font-medium">
              No projects found in the "{activeCategory}" category.
            </div>
          )}
        </div>

        <div ref={observerTarget} className="py-20 flex justify-center w-full" />
      </div>

      <NewProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddProject={addProject} 
      />
    </div>
  );
}