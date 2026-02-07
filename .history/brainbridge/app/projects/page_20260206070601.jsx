"use client";
import React, { useState, useEffect, useMemo } from 'react';
import PublicHero from '../components/projects/PublicHero';
import CategoryFilter from '../components/projects/CategoryFilter';
import PublicProjectCard from '../components/projects/PublicProjectCard';
import TechTrends from '../components/projects/TechTrends';
import { Search, Globe, Zap, ArrowUpRight } from "lucide-react";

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
    <div className="bg-[#FFFFFF] min-h-screen text-[#08075C]">
      {/* Editorial Hero */}
      <PublicHero projects={projects.slice(0, 3)} />

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header Section: Clean & Structured */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
               <Globe size={14} className="text-[#3A38DE]" />
               <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">Global Registry</span>
            </div>
            <h2 className="text-6xl font-light tracking-tight leading-none mb-6">
              Explore <span className="font-bold">Innovations</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              A curated collection of community-driven nodes. Bridge the gap between conceptualization and deployment.
            </p>
          </div>

          <div className="relative group w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by tech or creator..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8F9FB] border-none rounded-xl py-5 pl-12 pr-6 text-sm font-medium outline-none focus:ring-2 focus:ring-[#3A38DE]/10 transition-all"
            />
          </div>
        </div>

        {/* Navigation & Insight Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-gray-100 pt-10">
          <aside className="lg:col-span-3 space-y-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">Classifications</p>
              <CategoryFilter active={activeCategory} setActive={setActiveCategory} />
            </div>
          </aside>

          <div className="lg:col-span-9">
            <TechTrends />
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 mt-12">
              {filteredProjects.map(proj => (
                <PublicProjectCard key={proj.id} project={proj} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA: Minimalist Industrial */}
        <div className="mt-40 pt-20 border-t border-gray-100 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-[#08075C] rounded-2xl flex items-center justify-center text-white mb-8">
            <Zap size={24} fill="currentColor" />
          </div>
          <h3 className="text-4xl font-bold mb-4">Contribute to the index.</h3>
          <p className="text-gray-400 max-w-sm mb-10 text-sm">Join the network and list your project to find collaborators and stakeholders.</p>
          <button className="flex items-center gap-3 bg-[#3A38DE] text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#08075C] transition-colors shadow-xl shadow-blue-500/10">
            Submit Project Node <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}