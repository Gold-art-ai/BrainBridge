"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, PenSquare, Github, Trash2, Quote, 
  Code2, Crown, Calendar, Binary, ExternalLink, Image as ImageIcon 
} from 'lucide-react';
import EditProjectModal from './EditProjectModal';

export default function ProjectView({ project, onUpdate, onDelete }) {
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (!project) return null;

  const getStatusTheme = (status) => {
    const map = {
      'Idea': { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500', border: 'border-amber-100' },
      'In Progress': { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500', border: 'border-blue-100' },
      'Completed': { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500', border: 'border-green-100' },
      'Stopped': { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500', border: 'border-red-100' }
    };
    return map[status] || { bg: 'bg-gray-50', text: 'text-gray-600', dot: 'bg-gray-400', border: 'border-gray-100' };
  };

  const theme = getStatusTheme(project.status);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* 1. Hero Section - Image Focused */}
      <div className="relative h-[450px] w-full overflow-hidden bg-[#08075C]">
        {/* Navigation */}
        <button 
          onClick={() => router.push('/dashboard')}
          className="absolute top-8 left-8 z-30 text-white/70 hover:text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
          System Dashboard
        </button>

        {/* Dynamic Image Handler */}
        {project.image ? (
          <div className="absolute inset-0">
            <img 
              src={project.image} 
              className="w-full h-full object-cover opacity-50 grayscale-[20%]" 
              alt={project.name}
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#08075C] via-[#08075C]/40 to-transparent" />
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#08075C] to-[#3A38DE] opacity-60">
             <ImageIcon size={64} className="text-white/10 mb-4" />
             <span className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em]">No Asset Preview</span>
          </div>
        )}

        {/* Hero Title Area */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-8 pb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="bg-[#3A38DE] text-white text-[9px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-md shadow-2xl">
                    {project.category}
                  </span>
                  <span className="text-white/40 text-[9px] font-black uppercase tracking-[0.3em]">
                    Node: {project.id?.toString().padStart(4, '0') || '7721'}
                  </span>
                </div>
                <h1 className="text-6xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
                  {project.name}
                </h1>
              </div>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsEditOpen(true)}
                  className="bg-white text-[#08075C] px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#3A38DE] hover:text-white transition-all shadow-2xl flex items-center gap-2"
                >
                  <PenSquare size={14} />
                  Edit Entity
                </button>
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    className="bg-white/5 backdrop-blur-xl text-white border border-white/10 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-all"
                  >
                    <Github size={16} />
                    Source
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Dossier Content Grid */}
      <div className="max-w-7xl mx-auto px-8 -mt-12 relative z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white p-12 rounded-[2.5rem] shadow-[0_20px_50px_-20px_rgba(8,7,92,0.1)] border border-gray-50">
              <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                <div className="w-10 h-[1px] bg-gray-100"></div>
                Project Synopsis
              </h3>
              <p className="text-3xl text-[#08075C] font-bold leading-tight tracking-tight italic border-l-[6px] border-[#3A38DE] pl-10">
                "{project.description}"
              </p>
            </section>

            <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100">
              <div className="flex items-center gap-2 mb-8">
                <Code2 size={16} className="text-[#3A38DE]" />
                <h4 className="font-black text-[#08075C] uppercase tracking-[0.2em] text-xs">Technical Deployment</h4>
              </div>
              <p className="text-[#475467] text-sm leading-8 font-medium">
                The <span className="text-[#08075C] font-black">"{project.name}"</span> architecture is deployed as a <span className={`px-2 py-0.5 rounded-md font-black text-[10px] uppercase tracking-wider ${theme.bg} ${theme.text}`}>{project.status}</span> node. 
                Built primarily with <span className="text-[#3A38DE] font-bold">{(project.tech && project.tech[0]) || 'Neural Stack'}</span>.
              </p>
            </section>
            
            {/* Danger Zone */}
            <section className="bg-red-50/30 p-8 rounded-[2rem] border border-red-100/50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                    <Trash2 size={18} />
                </div>
                <div>
                    <h4 className="text-red-900 font-black text-[11px] uppercase tracking-widest leading-none mb-1">Erase Node</h4>
                    <p className="text-red-600/60 text-[10px] font-medium italic">Deletes project data from BrainBridge.</p>
                </div>
              </div>
              <button 
                onClick={onDelete}
                className="bg-white border border-red-200 hover:bg-red-600 hover:text-white text-red-600 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
              >
                Confirm Delete
              </button>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className={`${theme.bg} ${theme.border} p-8 rounded-[2.5rem] border flex items-center justify-between shadow-sm`}>
              <div>
                <p className={`text-[9px] font-black ${theme.text} uppercase tracking-[0.3em] mb-2`}>Connectivity</p>
                <p className={`text-lg font-black ${theme.text} uppercase tracking-tighter`}>{project.status}</p>
              </div>
              <div className={`w-4 h-4 rounded-full ${theme.dot} shadow-[0_0_15px_${theme.dot}] animate-pulse`} />
            </div>

            <div className="bg-[#08075C] p-10 rounded-[2.5rem] shadow-2xl shadow-blue-900/30">
              <h4 className="text-white/30 text-[9px] font-black uppercase tracking-[0.4em] mb-8 flex items-center gap-2">
                <Binary size={12} /> Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {project.tech?.map(skill => (
                  <span key={skill} className="bg-white/5 text-white border border-white/10 px-4 py-2.5 rounded-xl text-[10px] font-bold backdrop-blur-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="text-[#08075C] text-[9px] font-black uppercase tracking-[0.4em] mb-8">Personnel</h4>
              <div className="space-y-6">
                {project.members?.map(member => (
                  <div key={member} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#08075C] text-xs font-black">
                      {member[0]}
                    </div>
                    <p className="text-xs font-bold text-[#08075C]">@{member.toLowerCase()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditProjectModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        onUpdateProject={onUpdate} 
        project={project}
      />
    </div>
  );
}