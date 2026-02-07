"use client";

import React from 'react';
import { 
  FolderCode, 
  Eye, 
  Users, 
  TrendingUp, 
  MoreHorizontal, 
  ExternalLink, 
  Pencil, 
  Archive 
} from 'lucide-react';

export default function DashboardContent() {
  return (
    <div className="space-y-10">
      {/* 1. WELCOME SECTION */}
      <div>
        <h2 className="text-xl font-bold text-slate-700">Welcome James 👋</h2>
        <h1 className="text-4xl font-black text-[#08075C] mt-2 tracking-tight">Dashboard</h1>
      </div>

      {/* 2. STATS CARDS - Exact match to your provided image */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Projects" value="7,265" trend="+11.01%" />
        <StatCard title="Viewers" value="7,265" trend="+11.01%" />
        <StatCard title="Active Collaborators" value="7,265" trend="+11.01%" />
        <StatCard title="Interprises" value="7,265" trend="+11.01%" />
      </div>

      {/* 3. MY PROJECTS SECTION */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-black text-[#08075C] tracking-tight">My Projects</h3>
          <button className="text-sm font-bold text-[#3A38DE] hover:underline transition-all">
            View all projects
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ProjectCard 
            name="NeuralBridge Protocol"
            description="A decentralized API for cross-chain neural network training and validation."
            status="In Progress"
            stack={["React", "Solidity", "Python"]}
            updated="2 hours ago"
          />
          <ProjectCard 
            name="Quantum Ledger Hub"
            description="Real-time visualization tool for enterprise-grade quantum computing assets."
            status="Idea"
            stack={["Next.js", "Go", "Tailwind"]}
            updated="1 day ago"
          />
        </div>
      </section>
    </div>
  );
}

/* --- SUB-COMPONENTS --- */

function StatCard({ title, value, trend }) {
  return (
    <div className="bg-white p-7 rounded-[1.5rem] shadow-sm border border-slate-100 flex flex-col justify-between min-h-[160px]">
      <div className="flex justify-between items-start">
        <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{title}</p>
        <div className="w-12 h-12 bg-[#EEF2FF] rounded-2xl flex items-center justify-center text-[#3A38DE]">
          {/* Dynamically choosing icons based on title */}
          {title === "Projects" && <FolderCode size={24} />}
          {title === "Viewers" && <Eye size={24} />}
          {title === "Active Collaborators" && <Users size={24} />}
          {title === "Interprises" && <TrendingUp size={24} />}
        </div>
      </div>
      <div>
        <h4 className="text-3xl font-black text-[#08075C] leading-none mb-2">{value}</h4>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-md flex items-center">
            {trend} ↗
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ name, description, status, stack, updated }) {
  // Logic for Status Badge Colors
  const statusStyles = {
    "Idea": "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-[#3A38DE]",
    "Completed": "bg-emerald-100 text-emerald-700",
    "Stopped": "bg-rose-100 text-rose-700"
  };

  return (
    <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-lg ${statusStyles[status]}`}>
            {status}
          </span>
          <h4 className="text-xl font-black text-[#08075C] mt-3 group-hover:text-[#3A38DE] transition-colors">
            {name}
          </h4>
        </div>
        <div className="flex gap-1">
          <ActionButton icon={<ExternalLink size={16} />} tooltip="View" />
          <ActionButton icon={<Pencil size={16} />} tooltip="Edit" />
          <ActionButton icon={<Archive size={16} />} tooltip="Archive" />
        </div>
      </div>

      <p className="text-slate-500 text-sm font-medium leading-relaxed mb-6 line-clamp-2">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {stack.map(tech => (
          <span key={tech} className="text-[10px] font-bold bg-slate-50 text-slate-500 border border-slate-100 px-3 py-1 rounded-full">
            {tech}
          </span>
        ))}
      </div>

      <div className="pt-5 border-t border-slate-50 flex justify-between items-center">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Last Updated: <span className="text-slate-600 ml-1">{updated}</span>
        </p>
        <button className="p-1 hover:bg-slate-50 rounded-lg transition-colors">
          <MoreHorizontal size={20} className="text-slate-300" />
        </button>
      </div>
    </div>
  );
}

function ActionButton({ icon, tooltip }) {
  return (
    <button className="p-2 text-slate-400 hover:text-[#3A38DE] hover:bg-[#EEF2FF] rounded-xl transition-all" title={tooltip}>
      {icon}
    </button>
  );
}