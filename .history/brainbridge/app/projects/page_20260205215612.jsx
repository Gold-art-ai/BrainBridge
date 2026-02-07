"use client";
import React, { useState, useEffect, useMemo } from 'react';
import PublicHero from '../components/projects/PublicHero';
import CategoryFilter from '../components/projects/CategoryFilter';
import PublicProjectCard from '../components/projects/PublicProjectCard';
import TechTrends from '../components/projects/TechTrends';
import {
  Plus,
  Search,
  Folder,
  LayoutDashboard,
  Inbox,
} from "lucide-react";
export default function PublicDiscoveryPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const publicData = [
      { id: "p1", name: "Quantum Ledger", description: "Decentralized protocol for high-frequency quantum trading.", creator: "Alex Rivers", category: "FinTech", status: "Completed", tech: ["Rust", "Solidity"], views: "2.4k", likes: "156", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80" },
      { id: "p2", name: "CryptoSec AI", description: "LLM-driven monitoring for global trading groups.", creator: "Sarah Chen", category: "AI / ML", status: "In Progress", tech: ["Python", "PyTorch"], views: "1.8k", likes: "312", image: "https://images.unsplash.com/photo-1640161704729-cbe966a08476?auto=format&fit=crop&w=800&q=80" },
      { id: "p3", name: "EcoMesh IoT", description: "Smart city sensor network for carbon tracking.", creator: "Marcus Thorne", category: "IoT", status: "Idea", tech: ["C++", "MQTT"], views: "942", likes: "88", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" },
      { id: "p4", name: "BioSync Pro", description: "Wearable integration for surgical recovery.", creator: "Dr. Elena Vance", category: "HealthTech", status: "Completed", tech: ["Swift", "TensorFlow"], views: "3.1k", likes: "442", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80" },
      { id: "p5", name: "EduSphere", description: "VR-based learning modules for remote engineering.", creator: "Julian Oks", category: "Education", status: "In Progress", tech: ["Unity", "C#"], views: "1.2k", likes: "205", image: "https://images.unsplash.com/photo-1478416272538-5f7e51dc5400?auto=format&fit=crop&w=800&q=80" },
      { id: "p6", name: "Nebula OS", description: "Open-source lightweight OS for edge nodes.", creator: "The Nebula Team", category: "Open Source", status: "In Progress", tech: ["C", "Assembly"], views: "5.7k", likes: "890", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" }
    ];
    setProjects(publicData);
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.creator.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [searchQuery, activeCategory, projects]);

  return (
    <div className="bg-[#fcfdff] min-h-screen relative overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3A38DE]/5 rounded-full blur-[120px] -mr-64 -mt-32 -z-10"></div>
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-blue-400/5 rounded-full blur-[100px] -ml-32 -z-10"></div>

      <PublicHero projects={projects.slice(0, 3)} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Modernized Explorer Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
          <div className="space-y-2">
            <h2 className="text-5xl font-[900] text-[#08075C] tracking-tight uppercase italic leading-none">
              Explore <span className="text-[#3A38DE]">Hub</span>
            </h2>
            <div className="flex items-center gap-3">
              <span className="w-10 h-[2px] bg-gradient-to-r from-[#3A38DE] to-transparent"></span>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">
                Community Ecosystem • {projects.length} Nodes
              </p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#3A38DE] to-[#08075C] rounded-2xl blur opacity-10 group-focus-within:opacity-25 transition duration-500"></div>
            <div className="relative flex items-center bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <i className="fa-solid fa-magnifying-glass pl-6 text-gray-300 text-xs"></i>
              <input 
                type="text" 
                placeholder="Search tech stack or creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full lg:w-[400px] py-5 px-6 text-xs font-bold text-[#08075C] outline-none placeholder:text-gray-300"
              />
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <section>
             <CategoryFilter active={activeCategory} setActive={setActiveCategory} />
          </section>
          
          <section>
            <TechTrends />
          </section>

          {/* Grid with specialized spacing */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10 mt-20">
            {filteredProjects.map(proj => (
              <PublicProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        </div>

        {/* High-Impact CTA */}
        <div className="mt-40 mb-20 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#3A38DE] via-[#08075C] to-[#3A38DE] rounded-[4rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#08075C] rounded-[3.5rem] p-20 text-center overflow-hidden border border-white/5">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-6 relative z-10">
              Fuel the <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">BrainBridge</span>
            </h2>
            <p className="text-blue-200/60 text-sm max-w-lg mx-auto mb-10 font-medium tracking-wide relative z-10 uppercase">
              Deploy your innovations to the global index and connect with industry leaders.
            </p>
            <button className="relative z-10 bg-[#3A38DE] text-white px-12 py-6 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] hover:scale-105 hover:bg-white hover:text-[#08075C] transition-all duration-500 shadow-2xl">
              Launch Project Node
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}