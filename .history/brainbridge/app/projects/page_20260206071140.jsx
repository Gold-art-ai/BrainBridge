"use client";
import React, { useState, useEffect, useMemo, useRef } from 'react';
import PublicHero from '@/components/projects/PublicHero';
import CategoryFilter from '@/components/projects/CategoryFilter';
import PublicProjectCard from '@/components/projects/PublicProjectCard';
import { Search, Globe, Filter, Sparkles, Loader2 } from "lucide-react";

export default function PublicDiscoveryPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);

  // Mock Data Fetching - Sorted by "Recent"
  const fetchProjects = (pageNum) => {
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const newBatch = [
        { id: `new-${pageNum}-1`, name: "Nexus Protocol", description: "Real-time synchronization for distributed edge nodes.", creator: "Liam Voss", category: "Open Source", status: "In Progress", tech: ["Go", "GRPC"], views: "1.2k", likes: "89", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&w=800&q=80" },
        { id: `new-${pageNum}-2`, name: "Synthetix UI", description: "A design system purely driven by mathematical constants.", creator: "Mia Zhao", category: "Design", status: "Completed", tech: ["React", "Tailwind"], views: "4.5k", likes: "210", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80" },
      ];
      setProjects(prev => [...prev, ...newBatch]);
      setLoading(false);
    }, 1000);
  };

  // Infinite Scroll Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        setPage(prev => prev + 1);
      }
    }, { threshold: 1.0 });

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    fetchProjects(page);
  }, [page]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [searchQuery, activeCategory, projects]);

  return (
    <div className="bg-white min-h-screen text-[#101828]">
      {/* 1. Feature Section (Editorial Style) */}
      <PublicHero project={projects[0]} />

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* 2. Section Header */}
        <div className="mb-12">
          <h2 className="text-sm font-semibold text-[#6941C6] mb-3">Recent Projects</h2>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="text-4xl font-bold tracking-tight text-[#101828]">Explore the Bridge</h3>
            
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#7F56D9]/10 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* 3. Filter Bar */}
        <div className="flex items-center gap-4 border-b border-gray-100 pb-6 mb-10 overflow-x-auto no-scrollbar">
          <CategoryFilter active={activeCategory} setActive={setActiveCategory} />
        </div>

        {/* 4. Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProjects.map((proj) => (
            <PublicProjectCard key={proj.id} project={proj} />
          ))}
        </div>

        {/* 5. Endless Scroll Trigger */}
        <div ref={loaderRef} className="py-20 flex justify-center">
          {loading && (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="animate-spin text-[#6941C6]" size={24} />
              <span className="text-xs font-medium text-gray-400">Loading more nodes...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}