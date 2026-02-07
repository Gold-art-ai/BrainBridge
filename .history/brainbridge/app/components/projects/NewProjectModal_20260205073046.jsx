"use client";
import React, { useState } from 'react';

export default function NewProjectModal({ isOpen, onClose, onAddProject }) {
  // Core State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Idea');
  const [github, setGithub] = useState('');
  const [projectType, setProjectType] = useState('Personal');
  
  // Dynamic Lists
  const [techStack, setTechStack] = useState(['React']);
  const [techInput, setTechInput] = useState('');
  const [members, setMembers] = useState([]);
  const [memberInput, setMemberInput] = useState('');

  const handleClose = () => {
    setName(''); setDescription(''); setStatus('Idea');
    setGithub(''); setProjectType('Personal'); setMembers([]);
    onClose();
  };

  const handleSubmit = () => {
    if (!name || !description) return alert("Missing required fields");
    onAddProject({
      name, description, status, github, projectType,
      tech: techStack, members
    });
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#08075C]/10 backdrop-blur-[2px]">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#3A38DE] flex items-center justify-center text-white shadow-lg shadow-blue-100">
              <i className="fa-solid fa-rocket text-[10px]"></i>
            </div>
            <h3 className="text-xs font-black text-[#08075C] uppercase tracking-[0.2em]">Project Initialization</h3>
          </div>
          <button onClick={handleClose} className="text-gray-300 hover:text-red-500 transition-colors"><i className="fa-solid fa-xmark"></i></button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto custom-scrollbar">
          
          {/* 1. Basic Info */}
          <div className="grid grid-cols-1 gap-4">
            <input 
              value={name} onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-[#3A38DE] transition-all" 
              placeholder="Project Title"
            />
            <textarea 
              value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-xs outline-none focus:border-[#3A38DE] resize-none" 
              placeholder="Detailed Vision..." rows="2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* 2. Status Selection */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Current Phase</label>
              <select 
                value={status} onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-3 text-[11px] font-bold text-[#08075C] outline-none"
              >
                <option value="Idea">💡 Idea Phase</option>
                <option value="In Progress">⚡ In Progress</option>
                <option value="Completed">✅ Completed</option>
                <option value="Stopped">🛑 Stopped</option>
              </select>
            </div>

            {/* 3. Personal vs Team Toggle */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Ownership</label>
              <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
                <button 
                  onClick={() => setProjectType('Personal')}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${projectType === 'Personal' ? 'bg-white shadow-sm text-[#3A38DE]' : 'text-gray-400'}`}
                >Personal</button>
                <button 
                  onClick={() => setProjectType('Team')}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${projectType === 'Team' ? 'bg-white shadow-sm text-[#3A38DE]' : 'text-gray-400'}`}
                >Team</button>
              </div>
            </div>
          </div>

          {/* 4. Conditional GitHub Link */}
          {status !== 'Idea' && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <label className="text-[9px] font-black text-[#3A38DE] uppercase tracking-widest ml-1 mb-1.5 block">Source Repository (Required)</label>
              <div className="relative">
                <i className="fa-brands fa-github absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                <input 
                  value={github} onChange={(e) => setGithub(e.target.value)}
                  className="w-full bg-blue-50/30 border border-blue-100 rounded-xl py-2.5 pl-11 pr-4 text-xs font-medium text-[#08075C] outline-none focus:border-[#3A38DE]" 
                  placeholder="https://github.com/username/repo"
                />
              </div>
            </div>
          )}

          {/* 5. Team Member Tagging (Conditional) */}
          {projectType === 'Team' && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Collaborators</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {members.map(m => (
                  <span key={m} className="bg-[#08075C] text-white px-2 py-1 rounded-md text-[9px] font-bold flex items-center gap-2">
                    @{m} <i onClick={() => setMembers(members.filter(i => i !== m))} className="fa-solid fa-xmark text-[8px] cursor-pointer"></i>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  value={memberInput} onChange={(e) => setMemberInput(e.target.value)}
                  className="flex-1 bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 text-xs outline-none" 
                  placeholder="Username..."
                />
                <button 
                  onClick={() => { if(memberInput) { setMembers([...members, memberInput]); setMemberInput(''); }}}
                  className="bg-gray-100 px-4 rounded-xl text-[10px] font-black text-[#08075C] hover:bg-gray-200 transition-all"
                >TAG</button>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 flex justify-end items-center gap-4">
          <button onClick={handleClose} className="text-[10px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest">Discard</button>
          <button 
            onClick={handleSubmit}
            className="bg-[#3A38DE] text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Deploy Project
          </button>
        </div>
      </div>
    </div>
  );
}