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

  // --- Dynamic Skills & Members ---
  const [skills, setSkills] = useState(['React', 'Tailwind']);
  const [skillInput, setSkillInput] = useState('');
  const [members, setMembers] = useState([]);
  const [memberInput, setMemberInput] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  // Logic: Add tag on Enter/Comma, Delete last tag on Backspace if empty
  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = skillInput.trim().replace(',', '');
      if (val && !skills.includes(val)) {
        setSkills([...skills, val]);
        setSkillInput('');
      }
    } else if (e.key === 'Backspace' && !skillInput && skills.length > 0) {
      // Remove last skill if input is empty
      setSkills(skills.slice(0, -1));
    }
  };

  const handleClose = () => {
    setPreview(null); setName(''); setDescription('');
    setStatus('Idea'); setGithub(''); setProjectType('Personal');
    setSkills(['React', 'Tailwind']); setMembers([]);
    onClose();
  };

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) return alert("Missing fields");
    onAddProject({
      name, description, status, github, projectType,
      skills, members, image: preview
    });
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#08075C]/10 backdrop-blur-[2px]">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-white">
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
            
            <textarea 
              rows="3" 
              value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-4 text-xs outline-none focus:border-[#3A38DE] text-[#08075C] leading-relaxed resize-none" 
              placeholder="Value Proposition (3 lines max)..."
              style={{ display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
            />
          </div>

          {/* 3. Dynamic Skills Input (Fixed Visibility) */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Required Skills & Tech</label>
            <div className="flex flex-wrap gap-2 p-2.5 bg-gray-50 border border-gray-100 rounded-xl focus-within:border-[#3A38DE] focus-within:bg-white transition-all min-h-[45px]">
              {skills.map(tag => (
                <span key={tag} className="flex items-center gap-1.5 bg-[#3A38DE] text-white px-2 py-1 rounded-md text-[9px] font-bold animate-in fade-in zoom-in duration-200">
                  {tag} 
                  <button 
                    type="button"
                    onClick={() => setSkills(skills.filter(t => t !== tag))} 
                    className="hover:text-red-300 transition-colors"
                  >
                    <i className="fa-solid fa-xmark text-[7px]"></i>
                  </button>
                </span>
              ))}
              <input 
                value={skillInput} 
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                className="bg-transparent text-[11px] outline-none font-bold text-[#08075C] placeholder-gray-400 flex-grow min-w-[80px]" 
                placeholder={skills.length === 0 ? "Add skills..." : ""}
              />
            </div>
            <p className="text-[8px] text-gray-400 ml-1">Press <span className="font-bold">Enter</span> or <span className="font-bold">Comma</span> to add. <span className="font-bold">Backspace</span> to delete.</p>
          </div>

          {/* 4. Toggles */}
          <div className="grid grid-cols-2 gap-4">
            <select 
              value={status} onChange={(e) => setStatus(e.target.value)}
              className="bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-3 text-[11px] font-bold text-[#08075C] outline-none"
            >
              <option value="Idea">Idea Phase</option>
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
              <div className="flex flex-wrap gap-2">
                {members.map(m => (
                  <span key={m} className="bg-gray-100 text-[#08075C] px-2 py-1 rounded-md text-[9px] font-bold flex items-center gap-2 border border-gray-200">
                    @{m} <i onClick={() => setMembers(members.filter(i => i !== m))} className="fa-solid fa-xmark text-[8px] cursor-pointer hover:text-red-500"></i>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  value={memberInput} 
                  onChange={(e) => setMemberInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), setMembers([...members, memberInput]), setMemberInput(''))}
                  className="flex-1 bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 text-xs outline-none focus:border-[#3A38DE] text-[#08075C]" 
                  placeholder="Tag team members..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={handleClose} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Discard</button>
          <button 
            onClick={handleSubmit}
            className="bg-[#3A38DE] text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Add Project
          </button>
        </div>
      </div>
    </div>
  );
}