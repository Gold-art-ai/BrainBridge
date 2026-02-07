"use client";
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, MessageSquare, Users, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("my_projects");
    const userProjects = saved ? JSON.parse(saved) : [];
    const initialData = [
      { id: "p1", name: "Quantum Ledger", creator: "Alex Rivers", category: "FinTech", description: "Decentralized protocol for high-frequency quantum trading.", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80" },
      { id: "p2", name: "CryptoSec AI", creator: "Sarah Chen", category: "AI / ML", description: "LLM-driven monitoring for global trading groups.", image: "https://images.unsplash.com/photo-1640161704729-cbe966a08476?auto=format&fit=crop&w=800&q=80" }
    ];

    const found = [...userProjects, ...initialData].find(p => p.id.toString() === id);
    setProject(found);
  }, [id]);

  const handleCollaborate = () => {
    // Redirect to inbox with context
    const message = `Hi ${project.creator}, I saw your project "${project.name}" and would love to collaborate!`;
    router.push(`/dashboard/inbox?newChat=true&project=${encodeURIComponent(project.name)}&to=${encodeURIComponent(project.creator)}&msg=${encodeURIComponent(message)}`);
  };

  if (!project) return <div className="min-h-screen flex items-center justify-center font-bold text-[#08075C]">Synchronizing Node Data...</div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Navigation */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#3A38DE] transition-colors">
          <ArrowLeft size={16} /> Back to Discovery
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Project Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="inline-block px-3 py-1 bg-blue-50 text-[#3A38DE] text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              {project.category}
            </span>
            <h1 className="text-5xl font-black text-[#08075C] leading-tight mb-6">
              {project.name}
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            {/* COLLABORATION BUTTON */}
            <button 
              onClick={handleCollaborate}
              className="flex items-center justify-center gap-3 bg-[#08075C] hover:bg-[#3A38DE] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-blue-900/10 group"
            >
              <MessageSquare size={18} className="group-hover:rotate-12 transition-transform" />
              Request Collaboration
            </button>
          </div>

          <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
            <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Technical Specs / Architect info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
            <Users className="text-[#3A38DE] mb-4" size={24} />
            <h4 className="font-bold text-[#08075C] text-sm mb-1">Architect</h4>
            <p className="text-gray-500 text-xs">{project.creator}</p>
          </div>
          <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
            <Shield className="text-[#3A38DE] mb-4" size={24} />
            <h4 className="font-bold text-[#08075C] text-sm mb-1">Project Status</h4>
            <p className="text-gray-500 text-xs">{project.status || "Public Node"}</p>
          </div>
          <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
            <Zap className="text-[#3A38DE] mb-4" size={24} />
            <h4 className="font-bold text-[#08075C] text-sm mb-1">Tech Stack</h4>
            <p className="text-gray-500 text-xs">{(project.tech || ["Next.js", "AI"]).join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}