"use client";
import React, { useState } from 'react';

export default function NewProjectModal({ isOpen, onClose, onAddProject }) {
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleClose = () => {
    // Reset internal state and close
    setPreview(null);
    setName('');
    setDescription('');
    onClose();
  };

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) {
      alert("Please provide a project name and value proposition.");
      return;
    }

    // Call the parent function to add the project to the list
    onAddProject({
      name,
      description,
      status: "Idea",
      tech: ["React", "Tailwind"], // Default tags for now
      image: preview
    });

    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#08075C]/20 backdrop-blur-sm">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-black text-[#08075C] uppercase tracking-widest">Project Configuration</h3>
            <p className="text-[10px] text-gray-400 font-medium italic">Define your innovation's core parameters</p>
          </div>
          <button onClick={handleClose} className="text-gray-400 hover:text-red-500 transition-colors">
            <i className="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {/* 1. Image Upload Section */}
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2 ml-1">
              Project Cover Image
            </label>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-100 bg-gray-50 flex-shrink-0 overflow-hidden relative group">
                {preview ? (
                  <>
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setPreview(null)}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs transition-opacity"
                    >
                      <i className="fa-solid fa-trash-can text-sm"></i>
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                    <i className="fa-solid fa-cloud-arrow-up text-lg mb-1"></i>
                    <span className="text-[8px] font-bold uppercase">Empty</span>
                  </div>
                )}
              </div>

              <div className="flex-1">
                <label className="cursor-pointer">
                  <span className="inline-block bg-white border border-gray-200 px-4 py-2 rounded-lg text-[10px] font-bold text-[#08075C] hover:border-[#3A38DE] hover:text-[#3A38DE] transition-all mb-1">
                    Select Graphic
                  </span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
                <p className="text-[9px] text-gray-400 leading-relaxed">
                  Recommended ratio 16:9. Max size 2MB.<br/>Supported: JPG, PNG, WEBP.
                </p>
              </div>
            </div>
          </div>

          <div className="h-px bg-gray-50 w-full"></div>

          {/* 2. Text Inputs */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 ml-1">
                Project Name
              </label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Unique Identifier"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 text-xs outline-none focus:border-[#3A38DE] font-semibold text-[#08075C]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 ml-1">
                Value Proposition
              </label>
              <textarea 
                rows="2"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the core innovation..."
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 text-xs outline-none focus:border-[#3A38DE] text-[#08075C]"
              ></textarea>
            </div>
          </div>

          {/* 3. Tech Tags */}
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2 ml-1">
              Core Technologies
            </label>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'AI/ML'].map(tag => (
                <div key={tag} className="flex items-center gap-1.5 bg-[#F8F9FF] border border-blue-100 px-2 py-1 rounded-md text-[9px] font-bold text-[#3A38DE]">
                  {tag} <i className="fa-solid fa-xmark text-[7px] cursor-pointer opacity-50 hover:opacity-100"></i>
                </div>
              ))}
              <button className="text-[9px] font-bold text-gray-300 border border-dashed border-gray-200 px-2 py-1 rounded-md hover:text-[#3A38DE] hover:border-[#3A38DE] transition-all">
                + ADD TAG
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
          <span className="text-[9px] font-bold text-gray-400 italic">Ready to deploy...</span>
          <div className="flex gap-3">
            <button onClick={handleClose} className="text-[10px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors">
              Discard
            </button>
            <button 
              onClick={handleSubmit}
              className="bg-[#3A38DE] text-white px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-[#08075C] transition-all"
            >
              Initialize Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}