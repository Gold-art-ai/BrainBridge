"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  PenSquare, 
  Github, 
  Trash2, 
  Quote, 
  Code2, 
  Crown, 
  Calendar, 
  Binary,
  ExternalLink 
} from 'lucide-react';
import EditProjectModal from './EditProjectModal';

export default function ProjectView({ project, onUpdate, onDelete }) {
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (!project) return null;

  const getStatusTheme = (status) => {
    const map = {
      'Idea': { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500', border: 'border-amber-100' },
      'In Progress': { bg: 'bg-[#3A38DE]/5', text: 'text-[#3A38DE]', dot: 'bg-[#3A38DE]', border: 'border-[#3A38DE]/10' },
      'Completed': { bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-500', border: 'border-emerald-100' },
      'Stopped': { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500', border: 'border-red-100' }
    };
    return map[status] || { bg: 'bg-gray-50', text: 'text-gray-600', dot: 'bg-gray-400', border: 'border-gray-100' };
  };

  const theme = getStatusTheme(project.status);

  return (
    <div className="min-h-screen bg-[#FCFCFF]">
      {/* 1. Technical Hero Section */}
      <div className="relative h-[450px] w-full overflow-hidden bg-[#08075C]">
        {/* Back Navigation */}
        <button 
          onClick={() => router.push('/dashboard')}
          className="absolute top-8 left-8 z-30 text-white/40 hover:text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to System
        </button>

        {/* Ambient Background */}
        {project.image ? (
          <div className="absolute inset-0">
            <img 
              src={project.image} 
              className="w-full h-full object-cover opacity-30 grayscale-[0.3]" 
              alt={project.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08075C] via-[#08075C]/60 to-transparent" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#3A38DE]/40 via-[#08075C] to-[#08075C]" />
        )}
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-8 pb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <span className="bg-[#3A38DE] text-white text-[9px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-md shadow-2xl">
                    {project.category}
                    </span>
                    <span className="text-white/30 text-[9px] font-black uppercase tracking-[0.3em]">
                        Node ID: {project.id?.toString().padStart(4, '0') || '7721'}
                    </span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">
                  {project.name}
                </h1>
              </div>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsEditOpen(true)}
                  className="bg-white text-[#08075C] px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#3A38DE] hover:text-white transition-all shadow-2xl flex items-center gap-2 group"
                >
                  <PenSquare size={14} />
                  Modify Entity
                </button>
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    className="bg-white/5 backdrop-blur-xl text-white border border-white/10 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-all"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Content Architecture */}
      <div className="max-w-7xl mx-auto px-8 -mt-12 relative z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Dossier Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Value Statement */}
            <section className="bg-white p-12 rounded-[2.5rem] shadow-[0_20px_50px_-20px_rgba(8,7,92,0.1)] border border-gray-50 relative overflow-hidden">
              <Quote className="absolute -top-4 -right-4 text-[#3A38DE]/5 w-32 h-32" />
              <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                <div className="w-10 h-[1px] bg-gray-100"></div>
                Project Core Intelligence
              </h3>
              <p className="text-3xl text-[#08075C] font-bold leading-tight tracking-tight italic border-l-[6px] border-[#3A38DE] pl-10">
                {project.description}
              </p>
            </section>

            {/* Dev Log / Technical Details */}
            <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100">
              <div className="flex items-center gap-2 mb-8">
                  <Code2 size={16} className="text-[#3A38DE]" />
                  <h4 className="font-black text-[#08075C] uppercase tracking-[0.2em] text-xs">Architectural Overview</h4>
              </div>
              <p className="text-[#475467] text-sm leading-8 font-medium">
                The <span className="text-[#08075C] font-black">"{project.name}"</span> infrastructure is currently operating in the <span className={`px-2 py-0.5 rounded-md font-black text-[10px] uppercase tracking-wider ${theme.bg} ${theme.text}`}>{project.status}</span> stage. 
                Our stack utilizes <span className="text-[#3A38DE] font-bold">{(project.tech && project.tech[0]) || 'Custom Frameworks'}</span> to achieve maximum computational efficiency within the {project.category} vertical.
              </p>
            </section>

            {/* Danger Zone - Refined */}
            <section className="bg-red-50/20 p-8 rounded-[2rem] border border-red-100/50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                    <Trash2 size={18} />
                </div>
                <div>
                    <h4 className="text-red-900 font-black text-[11px] uppercase tracking-widest leading-none mb-1">Archive Entity</h4>
                    <p className="text-red-600/60 text-[10px] font-medium italic">Warning: This action terminates all node connections.</p>
                </div>
              </div>
              <button 
                onClick={onDelete}
                className="bg-white border border-red-200 hover:bg-red-600 hover:text-white text-red-600 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm"
              >
                Delete Permanently
              </button>
            </section>
          </div>

          {/* Sidebar Metrics */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Live Status Component */}
            <div className={`${theme.bg} ${theme.border} p-8 rounded-[2.5rem] border flex items-center justify-between shadow-sm relative overflow-hidden group`}>
              <div>
                <p className={`text-[9px] font-black ${theme.text} uppercase tracking-[0.3em] mb-2`}>Node Status</p>
                <p className={`text-lg font-black ${theme.text} uppercase tracking-tighter`}>{project.status}</p>
              </div>
              <div className="relative">
                <div className={`w-4 h-4 rounded-full ${theme.dot} animate-ping absolute inset-0 opacity-20`} />
                <div className={`w-4 h-4 rounded-full ${theme.dot} shadow-[0_0_15px_${theme.dot}]`} />
              </div>
            </div>

            {/* Technical Stack Card */}
            <div className="bg-[#08075C] p-10 rounded-[2.5rem] shadow-2xl shadow-blue-900/30 border border-white/5">
              <h4 className="text-white/30 text-[9px] font-black uppercase tracking-[0.4em] mb-8 flex items-center gap-2">
                  <Binary size={12} /> Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {project.tech?.map(skill => (
                  <span key={skill} className="bg-white/5 text-white border border-white/10 px-4 py-2.5 rounded-xl text-[10px] font-bold backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Team / Stakeholders */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="text-[#08075C] text-[9px] font-black uppercase tracking-[0.4em] mb-10">Personnel</h4>
              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#3A38DE]/5 border border-[#3A38DE]/10 flex items-center justify-center text-[#3A38DE] transition-transform group-hover:rotate-6">
                    <Crown size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#08075C] uppercase tracking-tight">Lead Architect</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Primary Node</p>
                  </div>
                </div>
                
                {project.members?.map(member => (
                  <div key={member} className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#08075C] text-xs font-black uppercase shadow-inner">
                      {member[0]}
                    </div>
                    <div>
                        <p className="text-xs font-bold text-[#08075C]">@{member.toLowerCase()}</p>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">Contributor</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex flex-col items-center justify-center text-center">
                <Calendar size={14} className="text-gray-300 mb-3" />
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Deployment</p>
                <p className="text-[10px] font-black text-[#08075C]">
                  {project.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'FEB 2026'}
                </p>
              </div>
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex flex-col items-center justify-center text-center">
                <ExternalLink size={14} className="text-gray-300 mb-3" />
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Environment</p>
                <p className="text-[10px] font-black text-[#3A38DE] uppercase tracking-tighter">
                    {project.projectType || 'Staging'}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Logic Components */}
      <EditProjectModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        onUpdateProject={onUpdate} 
        project={project}
      />
    </div>
  );
}