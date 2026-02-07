"use client";
import React, { useState } from 'react';

export default function NewProjectModal({ isOpen, onClose, onAddProject }) {
  // --- Form State ---
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Idea');
  const [github, setGithub] = useState('');
  const [projectType, setProjectType] = useState('Personal');

  // --- Dynamic Skills/Tech State ---
  const [skills, setSkills] = useState(['React', 'Tailwind']);
  const [skillInput, setSkillInput] = useState('');
  const [members, setMembers] = useState([]);
  const [memberInput, setMemberInput] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  // Improved Tag Logic: Handles Enter and Comma
  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = skillInput.trim().replace(',', '');
      if (val && !skills.includes(val)) {
        setSkills([...skills, val]);
        setSkillInput('');
      }
    }
  };

  const handleAddMember = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = memberInput.trim();
      if (val && !members.includes(val)) {
        setMembers([...members, val]);
        setMemberInput('');
      }
    }
  };

  const handleClose = () => {
    setPreview(null); setName(''); setDescription('');
    setStatus('Idea'); setGithub(''); setProjectType('Personal');
    setSkills(['React', 'Tailwind']); setMembers([]);
    onClose();
  };

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) {
      alert("Please provide a project name and description.");
      return;
    }
    onAddProject({
      name, description, status, github, projectType,
      skills, members, image: preview,
      createdAt: new Date().toISOString()
    });
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#08075C]/10 backdrop-blur-[2px]">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-black text-[#08075C] uppercase tracking-widest">Project Configuration</h3>
            <p className="text-[10px] text-gray-400 font-medium italic">Define your innovation parameters</p>
          </div>
          <button onClick={handleClose} className="text-gray-400 hover:text-red-500 transition-colors">
            <i className="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
          
          {/* 1. Image Upload */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-100 bg-gray-50 flex-shrink-0 overflow-hidden relative group">
              {preview ? (
                <>
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  <button onClick={() => setPreview(null)} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs transition-opacity">
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                  <i className="fa-solid fa-camera text-lg"></i>
                </div>
              )}
            </div>
            <label className="cursor-pointer bg-white border border-gray-200 px-4 py-2 rounded-lg text-[10px] font-bold text-[#08075C] hover:border-[#3A38DE] transition-all">
              Select Graphic
              <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>
          </div>

          {/* 2. Text Inputs */}
          <div className="space-y-4">
            <input 
              value={name} onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-4 text-xs font-semibold outline-none focus:border-[#3A38DE] text-[#08075C]" 
              placeholder="Project Name"
            />
            
            {/* 3-Line Constrained Textarea */}
            <div className="relative">
              <textarea 
                rows="3" 
                value={description} onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-4 text-xs outline-none focus:border-[#3A38DE] text-[#08075C] line-clamp-3 leading-relaxed" 
                placeholder="Value Proposition (Displayed in 3 lines max)..."
              />
              <span className="absolute right-3 bottom-2 text-[8px] text-gray-300 font-bold uppercase">Vision</span>
            </div>
          </div>

          {/* 3. Dynamic Skills Input (Modern Tag Interface) */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Required Skills & Tech</label>
            <div className="flex flex-wrap gap-2 p-2.5 bg-gray-50 border border-gray-100 rounded-xl focus-within:border-[#3A38DE] transition-all">
              {skills.map(tag => (
                <span key={tag} className="flex items-center gap-1.5 bg-[#3A38DE] text-white px-2 py-1 rounded-md text-[9px] font-bold animate-in fade-in zoom-in duration-200">
                  {tag} 
                  <i onClick={() => setSkills(skills.filter(t => t !== tag))} className="fa-solid fa-xmark text-[7px] cursor-pointer hover:text-red-300"></i>
                </span>
              ))}
              <input 
                value={skillInput} 
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleAddSkill}
                className="bg-transparent text-[10px] outline-none font-bold placeholder-gray-300 flex-1 min-w-[120px]" 
                placeholder="Add skill (Enter or Comma)"
              />
            </div>
          </div>

          {/* 4. Toggles & Conditional UI */}
          <div className="grid grid-cols-2 gap-4">
            <select 
              value={status} onChange={(e) => setStatus(e.target.value)}
              className="bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-3 text-[11px] font-bold text-[#08075C] outline-none"
            >
              <option value="Idea">Idea</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
              <button 
                onClick={() => setProjectType('Personal')}
                className={`flex-1 py-1.5 rounded-lg text-[9px] font-bold transition-all ${projectType === 'Personal' ? 'bg-white shadow-sm text-[#3A38DE]' : 'text-gray-400'}`}
              >Personal</button>
              <button 
                onClick={() => setProjectType('Team')}
                className={`flex-1 py-1.5 rounded-lg text-[9px] font-bold transition-all ${projectType === 'Team' ? 'bg-white shadow-sm text-[#3A38DE]' : 'text-gray-400'}`}
              >Team</button>
            </div>
          </div>

          {/* 5. Team Tagging */}
          {projectType === 'Team' && (
            <div className="animate-in slide-in-from-top-2 duration-300 space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Collaborators</label>
              <div className="flex gap-2">
                <input 
                  value={memberInput} onChange={(e) => setMemberInput(e.target.value)}
                  onKeyDown={handleAddMember}
                  className="flex-1 bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 text-xs outline-none" 
                  placeholder="Username..."
                />
                <button onClick={() => handleAddMember({key: 'Enter', preventDefault: ()=>{}})} className="bg-[#08075C] text-white px-4 rounded-xl text-[10px] font-black">TAG</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {members.map(m => (
                  <span key={m} className="bg-gray-100 text-[#08075C] px-2 py-1 rounded-md text-[9px] font-bold flex items-center gap-2 border border-gray-200">
                    @{m} <i onClick={() => setMembers(members.filter(i => i !== m))} className="fa-solid fa-xmark text-[8px] cursor-pointer"></i>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={handleClose} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Discard</button>
          <button 
            onClick={handleSubmit}
            className="bg-[#3A38DE] text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-100 hover:scale-[1.02] transition-all"
          >
            Add Project
          </button>
        </div>
      </div>
    </div>
  );
}