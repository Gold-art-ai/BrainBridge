"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  MessageSquare, 
  Users, 
  Shield, 
  Zap, 
  Globe, 
  Share2, 
  Terminal
} from 'lucide-react';
import Link from 'next/link';
import ProjectView from "<div styleName={} />
<div styleName={}></div>/components/projects/ProjectView"; 

export default function ProjectPage() {
  const { id } = useParams();
  const router = useRouter();
  const [project, setProject] = useState(null);

  // 1. Unified Fetching Logic
  useEffect(() => {
    const saved = localStorage.getItem('my_projects');
    const userProjects = saved ? JSON.parse(saved) : [];
    
    const initialData = [
      { id: "p1", name: "Quantum Ledger", creator: "Alex Rivers", category: "Fintech", description: "Decentralized protocol for high-frequency quantum trading.", tech: ["Rust", "Solidity"], status: "Active Node", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80" },
      { id: "p2", name: "CryptoSec AI", creator: "Sarah Chen", category: "AI / ML", description: "LLM-driven monitoring for global trading groups.", tech: ["Python", "PyTorch"], status: "Operational", image: "https://images.unsplash.com/photo-1640161704729-cbe966a08476?auto=format&fit=crop&w=800&q=80" }
    ];

    const found = [...userProjects, ...initialData].find(p => p.id.toString() === id.toString());
    
    if (found) {
      setProject(found);
    }
  }, [id]);

  // 2. Collaboration Redirect Logic
  const handleCollaborate = () => {
    const message = `Hi ${project.creator}, I'm interested in collaborating on the "${project.name}" node. Can we discuss the integration details?`;
    const params = new URLSearchParams({
      newChat: "true",
      project: project.name,
      to: project.creator || "Architect",
      msg: message
    });
    router.push(`/dashboard/inbox?${params.toString()}`);
  };

  const handleUpdate = (updatedProj) => {
    const allProjects = JSON.parse(localStorage.getItem('my_projects') || '[]');
    const newProjects = allProjects.map(p => p.id.toString() === id.toString() ? updatedProj : p);
    localStorage.setItem('my_projects', JSON.stringify(newProjects));
    setProject(updatedProj);
  };

  const handleDelete = () => {
    if (window.confirm("DECOMMISSION PROJECT FROM BRAINBRIDGE?")) {
      const allProjects = JSON.parse(localStorage.getItem('my_projects') || '[]');
      const filtered = allProjects.filter(p => p.id.toString() !== id.toString());
      localStorage.setItem('my_projects', JSON.stringify(filtered));
      router.push('/dashboard/projects');
    }
  };

  if (!project) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
       <div className="flex flex-col items-center gap-4">
         <div className="w-12 h-12 border-4 border-t-[#3A38DE] border-gray-100 rounded-full animate-spin"></div>
         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#08075C]">Initialising Module...</p>
       </div>
    </div>
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Header Navigation */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <Link href="/projects" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#3A38DE] transition-all">
          <ArrowLeft size={14} /> Discovery Hub
        </Link>
        <div className="flex gap-4">
           <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#08075C] transition-all"><Share2 size={16} /></button>
           <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#08075C] transition-all"><Globe size={16} /></button>
        </div>
      </div>

      {/* A. CORE VIEW */}
      <ProjectView 
        project={project} 
        onUpdate={handleUpdate} 
        onDelete={handleDelete} 
      />

      {/* B. WORKSPACE EXTENSIONS */}
      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Collaboration Card (The Main Action) */}
        <section className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
            <MessageSquare size={200} />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-[10px] font-black text-[#3A38DE] uppercase tracking-[0.2em] mb-4">Network Expansion</h3>
            <h2 className="text-3xl font-black text-[#08075C] mb-6 tracking-tight">Interested in this node?</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xl">
              Connect directly with the architect to request technical documentation, 
              API integration access, or collaborative development permissions.
            </p>
            
            <button 
              onClick={handleCollaborate}
              className="flex items-center gap-4 bg-[#08075C] text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#3A38DE] transition-all shadow-xl shadow-blue-900/10 active:scale-95"
            >
              <MessageSquare size={18} />
              Request Collaboration
            </button>
          </div>
        </section>

        {/* Stats / System Info */}
        <div className="space-y-8">
           <section className="bg-[#08075C] p-8 rounded-[2.5rem] text-white">
              <h3 className="text-[9px] font-black text-blue-300 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <Terminal size={14} /> Node Metadata
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">Status</span>
                  <span className="text-xs font-black text-green-400 uppercase tracking-widest">{project.status || 'Active'}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">Architect</span>
                  <span className="text-xs font-black">{project.creator || 'Root User'}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">Encryption</span>
                  <span className="text-xs font-black">Lvl. 4 SSL</span>
                </div>
              </div>
           </section>

           <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
             <h3 className="text-[10px] font-black text-[#08075C] uppercase tracking-[0.2em] mb-4">Tech Stack</h3>
             <div className="flex flex-wrap gap-2">
                {(project.tech || ["Next.js"]).map(t => (
                  <span key={t} className="px-3 py-1.5 bg-gray-50 rounded-lg text-[9px] font-black text-[#3A38DE] border border-gray-100 uppercase">
                    {t}
                  </span>
                ))}
             </div>
           </section>
        </div>
      </div>
    </div>
  );
}