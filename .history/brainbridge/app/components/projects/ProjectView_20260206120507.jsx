"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import EditProjectModal from './EditProjectModal';

export default function ProjectView({ project, onUpdate, onDelete }) {
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (!project) return null;

  // Dynamic status colors for the badge and dot
  const getStatusTheme = (status) => {
    const map = {
      'Idea': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500', border: 'border-amber-100' },
      'In Progress': { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500', border: 'border-green-100' },
      'Completed': { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500', border: 'border-blue-100' },
      'Stopped': { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500', border: 'border-red-100' }
    };
    return map[status] || { bg: 'bg-gray-50', text: 'text-gray-700', dot: 'bg-gray-400', border: 'border-gray-100' };
  };

  const theme = getStatusTheme(project.status);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] w-full overflow-hidden bg-[#08075C]">
        {/* Back Navigation */}
        <button 
          onClick={() => router.push('/dashboard')}
          className="absolute top-8 left-8 z-20 text-white/50 hover:text-white flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all"
        >
          <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
        </button>

        {project.image ? (
          <img 
            src={project.image} 
            className="w-full h-full object-cover opacity-40 blur-[1px]" 
            alt={project.name}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#08075C] to-[#3A38DE] opacity-40" />
        )}
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4">
                <span className="bg-[#3A38DE] text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full inline-block shadow-xl">
                  {project.category}
                </span>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-none">
                  {project.name}
                </h1>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsEditOpen(true)}
                  className="bg-white text-[#08075C] px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all shadow-2xl flex items-center gap-2"
                >
                  <i className="fa-solid fa-pen-to-square"></i>
                  Edit Project
                </button>
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/20 transition-all"
                  >
                    <i className="fa-brands fa-github text-base"></i>
                    <Github></Github>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-50">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                <span className="w-8 h-px bg-gray-200"></span>
                Value Proposition
              </h3>
              <p className="text-2xl text-[#08075C] font-semibold leading-relaxed italic border-l-4 border-[#3A38DE] pl-8">
                "{project.description}"
              </p>
            </section>

            <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="font-black text-[#08075C] uppercase tracking-widest text-xs mb-6">Development Log</h4>
              <p className="text-gray-500 text-sm leading-8">
                This initiative is currently categorized under the <span className={`px-2 py-0.5 rounded-md font-bold ${theme.bg} ${theme.text}`}>{project.status}</span> lifecycle phase. 
                Our team is leveraging <span className="text-[#3A38DE] font-bold">{(project.tech && project.tech[0]) || 'Modern Tech'}</span> to ensure high-performance 
                delivery and modular scalability for the {project.category} landscape.
              </p>
            </section>

            {/* Danger Zone */}
            <section className="bg-red-50/30 p-8 rounded-[2.5rem] border border-red-100 flex items-center justify-between">
              <div>
                <h4 className="text-red-900 font-black text-[10px] uppercase tracking-widest">Danger Zone</h4>
                <p className="text-red-600/60 text-[10px] italic">Deleting this project is irreversible.</p>
              </div>
              <button 
                onClick={onDelete}
                className="bg-red-100 hover:bg-red-200 text-red-700 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
              >
                Delete Project
              </button>
            </section>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Live Status Card */}
            <div className={`${theme.bg} ${theme.border} p-8 rounded-[2rem] border flex items-center justify-between shadow-sm`}>
              <div>
                <p className={`text-[8px] font-black ${theme.text} uppercase tracking-[0.2em] mb-1`}>Current Status</p>
                <p className={`text-sm font-black ${theme.text} uppercase`}>{project.status}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${theme.dot} animate-pulse shadow-[0_0_12px_rgba(0,0,0,0.1)]`} />
            </div>

            {/* Tech Stack Card */}
            <div className="bg-[#08075C] p-8 rounded-[2rem] shadow-2xl shadow-blue-900/20">
              <h4 className="text-white/40 text-[9px] font-black uppercase tracking-[0.3em] mb-6">Engineered With</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech?.map(skill => (
                  <span key={skill} className="bg-white/10 text-white border border-white/10 px-3 py-2 rounded-xl text-[9px] font-bold backdrop-blur-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Team Members Card */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <h4 className="text-[#08075C] text-[9px] font-black uppercase tracking-[0.3em] mb-8">Collaborators</h4>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#3A38DE] font-black shadow-inner">
                    <i className="fa-solid fa-crown text-xs"></i>
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#08075C]">Lead Architect</p>
                    <p className="text-[10px] text-gray-400 italic">Project Owner</p>
                  </div>
                </div>
                {project.members?.map(member => (
                  <div key={member} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/50 flex items-center justify-center text-[#3A38DE] text-[10px] font-black uppercase">
                      {member[0]}
                    </div>
                    <p className="text-xs font-bold text-[#08075C]">@{member.toLowerCase()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[1.5rem] border border-gray-100 text-center">
                <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mb-2">Created</p>
                <p className="text-[10px] font-bold text-[#08075C]">
                  {project.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'Feb 2026'}
                </p>
              </div>
              <div className="bg-white p-6 rounded-[1.5rem] border border-gray-100 text-center">
                <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mb-2">Structure</p>
                <p className="text-[10px] font-bold text-[#3A38DE] uppercase tracking-tighter">{project.projectType || 'Personal'}</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Edit Modal Component */}
      <EditProjectModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        onUpdateProject={onUpdate} 
        project={project}
      />
    </div>
  );
}