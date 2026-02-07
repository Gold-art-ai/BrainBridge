"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProjectView({ project }) {
  const router = useRouter();
  
  // Roadmap remains local for now; in production, move this to the 'project' object
  const [roadmap] = useState([
    { task: "Core Engine Architecture", status: "completed" },
    { task: "Alpha Prototype Testing", status: "completed" },
    { task: "Neural Network Optimization", status: "current" },
    { task: "Public Beta Release", status: "upcoming" },
  ]);

  if (!project) return null;

  // Dynamic colors based on project status
  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return { bg: 'bg-blue-50/50', border: 'border-blue-100', text: 'text-blue-800', dot: 'bg-blue-500' };
      case 'stopped': return { bg: 'bg-red-50/50', border: 'border-red-100', text: 'text-red-800', dot: 'bg-red-500' };
      case 'idea': return { bg: 'bg-amber-50/50', border: 'border-amber-100', text: 'text-amber-800', dot: 'bg-amber-500' };
      default: return { bg: 'bg-green-50/50', border: 'border-green-100', text: 'text-green-800', dot: 'bg-green-500' };
    }
  };

  const statusStyle = getStatusStyles(project.status);

  return (
    <div className="min-h-screen bg-[#FDFDFF]">
      {/* --- 1. THE HERO --- */}
      <div className="relative h-[450px] w-full bg-[#08075C] overflow-hidden">
        {/* Navigation Back */}
        <button 
          onClick={() => router.push('/dashboard')}
          className="absolute top-8 left-8 z-20 text-white/50 hover:text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all"
        >
          <i className="fa-solid fa-arrow-left"></i> Back to Fleet
        </button>

        {project.image ? (
          <img src={project.image} className="w-full h-full object-cover opacity-40 mix-blend-overlay" alt="" />
        ) : (
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3A38DE 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#08075C] via-transparent to-transparent" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto w-full px-6">
            <div className="max-w-3xl space-y-6">
              <div className="flex items-center gap-3">
                <span className="bg-[#3A38DE] text-white text-[9px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full shadow-2xl">
                  {project.category || 'Uncategorized'}
                </span>
                <span className="text-white/40 text-[9px] font-bold uppercase tracking-widest italic">
                  REF: {project.id?.toString().slice(-6).toUpperCase() || 'NEW-PROJ'}
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">
                {project.name}
              </h1>
              <div className="flex gap-4 pt-4">
                {project.github && (
                  <a href={project.github} target="_blank" className="bg-white text-[#08075C] px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#3A38DE] hover:text-white transition-all shadow-xl">
                    Initialize Source
                  </a>
                )}
                <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all">
                  Documentation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- 2. THE GRID --- */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: MAIN CONTENT */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-50">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-2 w-12 bg-[#3A38DE] rounded-full" />
                <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Strategic Value</h2>
              </div>
              <p className="text-2xl md:text-3xl text-[#08075C] font-semibold leading-snug tracking-tight">
                {project.description}
              </p>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-50 shadow-sm">
              <h2 className="text-[10px] font-black text-[#08075C] uppercase tracking-[0.4em] mb-10">Project Roadmap</h2>
              <div className="space-y-6">
                {roadmap.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-6 group">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                      step.status === 'completed' ? 'bg-[#3A38DE] border-[#3A38DE] text-white' : 
                      step.status === 'current' ? 'border-[#3A38DE] text-[#3A38DE] animate-pulse' : 'border-gray-100 text-gray-200'
                    }`}>
                      {step.status === 'completed' ? <i className="fa-solid fa-check text-[10px]"></i> : <span className="text-[10px] font-black">{idx + 1}</span>}
                    </div>
                    <div className="flex-1 pb-6 border-b border-gray-50 group-last:border-0">
                      <p className={`text-sm font-bold uppercase tracking-widest ${step.status === 'upcoming' ? 'text-gray-300' : 'text-[#08075C]'}`}>
                        {step.task}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: SIDEBAR */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#08075C] text-white p-8 rounded-[2rem] shadow-2xl">
              <h3 className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 mb-6">Built Environment</h3>
              <div className="grid grid-cols-2 gap-3">
                {project.tech?.map(t => (
                  <div key={t} className="bg-white/5 border border-white/10 px-3 py-3 rounded-xl flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#3A38DE]" />
                    <span className="text-[10px] font-bold tracking-wider">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
              <h3 className="text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Human Capital</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-[#3A38DE] font-black">J</div>
                    <div>
                      <p className="text-xs font-black text-[#08075C]">John Doe</p>
                      <p className="text-[9px] text-gray-400 italic">Project Admin</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-crown text-[#3A38DE] text-xs"></i>
                </div>
                {project.members?.map(m => (
                  <div key={m} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/50 flex items-center justify-center text-[#3A38DE] font-bold text-xs">@{m[0].toUpperCase()}</div>
                    <p className="text-xs font-bold text-[#08075C]">@{m}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-4 border-2 border-dashed border-gray-100 rounded-2xl text-[9px] font-black text-gray-300 uppercase tracking-widest hover:border-[#3A38DE] hover:text-[#3A38DE] transition-all">
                Request to Join
              </button>
            </div>

            {/* Dynamic Deployment Status */}
            <div className={`${statusStyle.bg} p-6 rounded-[2rem] border ${statusStyle.border} flex items-center justify-between`}>
              <div>
                <p className={`text-[8px] font-black ${statusStyle.text} uppercase tracking-widest mb-1`}>Current Phase</p>
                <p className={`text-xs font-black ${statusStyle.text}`}>{project.status}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${statusStyle.dot} shadow-xl animate-pulse`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}