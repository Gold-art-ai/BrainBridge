"use client";

import React from 'react';
import { 
  TrendingUp, 
  Users, 
  FolderCode, 
  Eye, 
  MoreVertical,
  ArrowUpRight
} from 'lucide-react';

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* 1. WELCOME HEADER */}
      <div className="mb-2">
        <h2 className="text-xl font-bold text-slate-800">Welcome James 👋</h2>
        <h1 className="text-3xl font-black text-[#08075C] mt-1 tracking-tight">Dashboard</h1>
      </div>

      {/* 2. STATS GRID - Matched to your image style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Projects" value="7,265" trend="+11.01%" icon={<FolderCode size={24} />} />
        <StatCard label="Viewers" value="7,265" trend="+11.01%" icon={<Eye size={24} />} />
        <StatCard label="Active Collaborators" value="7,265" trend="+11.01%" icon={<Users size={24} />} />
        <StatCard label="Enterprises" value="7,265" trend="+11.01%" icon={<TrendingUp size={24} />} />
      </div>

      {/* 3. MY PROJECTS SECTION */}
      <section className="pt-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-[#08075C] tracking-tight">My Projects</h3>
          <button className="bg-[#3A38DE] text-white px-5 py-2 rounded-xl font-bold text-sm shadow-lg shadow-[#3A38DE]/20 hover:scale-105 transition-all">
            + Create Project
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ProjectRow 
            name="NeuralBridge Protocol" 
            status="In Progress" 
            stack={["React", "Node.js", "Python"]} 
            updated="Updated 2h ago"
            reach="1.2k views"
          />
          <ProjectRow 
            name="Quantum Ledger" 
            status="Idea" 
            stack={["Solidity", "Go"]} 
            updated="Updated 1d ago"
            reach="430 views"
          />
        </div>
      </section>
    </div>
  );
}

/* --- SUB-COMPONENTS --- */

function StatCard({ label, value, trend, icon }) {
  return (
    <div className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-bold text-slate-500 mb-1">{label}</p>
          <h4 className="text-2xl font-black text-[#08075C]">{value}</h4>
        </div>
        <div className="p-3 bg-[#F5F6FA] text-[#3A38DE] rounded-2xl">
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs font-black text-green-600">
        <ArrowUpRight size={14} />
        <span>{trend}</span>
      </div>
    </div>
  );
}

function ProjectRow({ name, status, stack, updated, reach }) {
  const statusConfig = {
    'Idea': 'bg-amber-100 text-amber-600',
    'In Progress': 'bg-blue-100 text-[#3A38DE]',
    'Completed': 'bg-green-100 text-green-600',
    'Stopped': 'bg-red-100 text-red-600'
  };

  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center justify-between group hover:border-[#3A38DE]/30 transition-all">
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 bg-[#F5F6FA] rounded-2xl flex items-center justify-center text-[#3A38DE]">
          <FolderCode size={28} />
        </div>
        <div>
          <div className="flex items-center gap-3">
            <h4 className="font-black text-lg text-[#08075C] tracking-tight">{name}</h4>
            <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${statusConfig[status]}`}>
              {status}
            </span>
          </div>
          <div className="flex gap-2 mt-1.5">
            {stack.map(s => (
              <span key={s} className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="text-right hidden sm:block">
          <p className="text-xs font-black text-[#08075C]">{reach}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{updated}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#F5F6FA] text-[#08075C] font-black text-xs rounded-lg hover:bg-[#3A38DE] hover:text-white transition-all">
            VIEW
          </button>
          <button className="p-2 text-slate-300 hover:text-[#08075C]">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}