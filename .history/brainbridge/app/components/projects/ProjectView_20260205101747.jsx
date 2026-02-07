// components/projects/ProjectView.jsx
"use client";
import React from 'react';

export default function ProjectView({ project }) {
  if (!project) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <div className="relative h-[350px] w-full overflow-hidden bg-[#08075C]">
        {project.image ? (
          <img 
            src={project.image} 
            className="w-full h-full object-cover opacity-60 blur-[2px]" 
            alt={project.name}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#08075C] to-[#3A38DE] opacity-50" />
        )}
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="bg-[#3A38DE] text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-4 inline-block shadow-xl">
                  {project.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic">
                  {project.name}
                </h1>
              </div>
              
              {project.github && (
                <a 
                  href={project.github} 
                  target="_blank" 
                  className="bg-white text-[#08075C] px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-transform shadow-2xl"
                >
                  <i className="fa-brands fa-github text-lg"></i>
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Description & Narrative */}
          <div className="lg:col-span-8 space-y-12">
            <section>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-gray-200"></span>
                Value Proposition
              </h3>
              <p className="text-xl text-[#08075C] font-medium leading-relaxed italic border-l-4 border-[#3A38DE] pl-6">
                "{project.description}"
              </p>
            </section>

            {/* Placeholder for long-form content or updates */}
            <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-black text-[#08075C] uppercase tracking-widest text-sm mb-4">Development Log</h4>
              <p className="text-gray-500 text-sm leading-7">
                This project is currently in the <span className="text-[#3A38DE] font-bold underline">{project.status}</span> phase. 
                Our primary focus is architecting the core engine using {project.tech?.[0]} and ensuring the 
                infrastructure can scale to accommodate future modular updates.
              </p>
            </section>
          </div>

          {/* Right Column: Metadata Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Tech Stack Card */}
            <div className="bg-[#08075C] p-6 rounded-3xl shadow-2xl shadow-blue-900/20">
              <h4 className="text-white text-[10px] font-black uppercase tracking-widest mb-6">Engineered With</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech?.map(skill => (
                  <span key={skill} className="bg-white/10 text-white border border-white/20 px-3 py-1.5 rounded-xl text-[10px] font-bold backdrop-blur-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Team Members Card */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="text-[#08075C] text-[10px] font-black uppercase tracking-widest mb-6">Collaborators</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-[#3A38DE]">
                    <i className="fa-solid fa-crown text-xs"></i>
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#08075C]">Lead Architect</p>
                    <p className="text-[10px] text-gray-400 italic">Project Owner</p>
                  </div>
                </div>
                {project.members?.map(member => (
                  <div key={member} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#3A38DE] text-[10px] font-bold">
                      {member[0].toUpperCase()}
                    </div>
                    <p className="text-xs font-bold text-[#08075C]">@{member}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Stats/Meta */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase">Deployed</p>
                <p className="text-xs font-bold text-[#08075C]">
                  {new Date(project.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase">Type</p>
                <p className="text-xs font-bold text-[#3A38DE]">{project.projectType}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}