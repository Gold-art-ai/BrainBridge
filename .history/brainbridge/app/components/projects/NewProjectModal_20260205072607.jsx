"use client";
import React, { useState } from 'react';

export default function NewProjectModal({ isOpen, onClose, onAddProject }) {
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('');
  const [techStack, setTechStack] = useState(['React', 'Node.js']); // Dynamic list

  // --- Dynamic Logic ---
  const addTech = () => {
    if (techInput.trim() && !techStack.includes(techInput)) {
      setTechStack([...techStack, techInput.trim()]);
      setTechInput('');
    }
  };

  const removeTech = (techToRemove) => {
    setTechStack(techStack.filter(t => t !== techToRemove));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) return alert("Fields required");
    onAddProject({ name, description, status: "Idea", tech: techStack, image: preview });
    handleClose();
  };

  const handleClose = () => {
    setPreview(null);
    setName('');
    setDescription('');
    setTechStack(['React', 'Node.js']);
    onClose();
  };

  if (!isOpen) return null;

  return (
    // Reduced blur (backdrop-blur-[2px]) and centered flex
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#08075C]/10 backdrop-blur-[2px]">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#3A38DE]/10 flex items-center justify-center text-[#3A38DE]">
              <i className="fa-solid fa-plus text-xs"></i>
            </div>
            <h3 className="text-xs font-black text-[#08075C] uppercase tracking-[0.2em]">Project Config</h3>
          </div>
          <button onClick={handleClose} className="text-gray-300 hover:text-red-500 transition-colors">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* 1. Image Section */}
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-xl border border-dashed border-gray-200 bg-gray-50 flex-shrink-0 overflow-hidden relative group">
              {preview ? (
                <img src={preview} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-200">
                  <i className="fa-solid fa-image text-xl"></i>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <label className="cursor-pointer bg-[#08075C] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-[#3A38DE] transition-all inline-block">
                Upload Cover
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
              <p className="text-[9px] text-gray-400 font-medium">PNG, JPG or WEBP. Max 2MB.</p>
            </div>
          </div>

          {/* 2. Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Identity</label>
              <input 
                value={name} onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 text-[11px] font-bold outline-none focus:border-[#3A38DE] transition-all" 
                placeholder="Project Name"
              />
            </div>
            <div>
              <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Vision</label>
              <textarea 
                value={description} onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 text-[11px] outline-none focus:border-[#3A38DE] transition-all resize-none" 
                placeholder="Brief description..." rows="2"
              />
            </div>
          </div>

          {/* 3. DYNAMIC Technologies */}
          <div>
            <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Stack Selection</label>
            <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100 mb-2">
              {techStack.map(tag => (
                <span key={tag} className="flex items-center gap-1.5 bg-white border border-gray-100 px-2 py-1 rounded text-[9px] font-bold text-[#3A38DE]">
                  {tag}
                  <i onClick={() => removeTech(tag)} className="fa-solid fa-xmark cursor-pointer hover:text-red-500 text-[8px]"></i>
                </span>
              ))}
              {techStack.length === 0 && <span className="text-[9px] text-gray-300 italic">No tags added...</span>}
            </div>
            
            <div className="flex gap-2">
              <input 
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTech()}
                className="flex-1 bg-white border border-gray-100 rounded-lg py-1.5 px-3 text-[10px] outline-none focus:border-[#3A38DE]"
                placeholder="Add tool (e.g. AWS, Figma)"
              />
              <button onClick={addTech} className="bg-gray-100 text-gray-500 px-3 rounded-lg text-[9px] font-bold hover:bg-[#3A38DE] hover:text-white transition-all">
                ADD
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 flex justify-end items-center gap-4">
          <button onClick={handleClose} className="text-[10px] font-bold text-gray-400 hover:text-[#08075C] uppercase tracking-widest">Cancel</button>
          <button 
            onClick={handleSubmit}
            className="bg-[#3A38DE] text-white px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-[0.15em] shadow-lg shadow-blue-100 hover:translate-y-[-1px] transition-all"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}