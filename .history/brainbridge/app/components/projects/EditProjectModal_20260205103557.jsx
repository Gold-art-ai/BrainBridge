// components/projects/EditProjectModal.jsx
"use client";
import React, { useState, useEffect } from 'react';

export default function EditProjectModal({ isOpen, onClose, onUpdateProject, project }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [github, setGithub] = useState('');

  // Sync state when modal opens with project data
  useEffect(() => {
    if (project) {
      setName(project.name);
      setDescription(project.description);
      setStatus(project.status);
      setCategory(project.category);
      setGithub(project.github || '');
    }
  }, [project, isOpen]);

  const handleSubmit = () => {
    onUpdateProject({
      ...project,
      name,
      description,
      status,
      category,
      github
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-[#08075C]/20 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black text-[#08075C] uppercase tracking-widest">Update Project</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-red-500"><i className="fa-solid fa-xmark"></i></button>
          </div>

          <div className="space-y-4">
            <input 
              value={name} onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-xs font-bold text-[#08075C] outline-none"
              placeholder="Project Name"
            />
            <textarea 
              value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-xs font-medium text-[#08075C] outline-none h-24 resize-none"
              placeholder="Description"
            />
            <select 
              value={status} onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-xs font-bold text-[#08075C] outline-none"
            >
              <option value="Idea">Idea</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Stopped">Stopped</option>
            </select>
          </div>

          <button 
            onClick={handleSubmit}
            className="w-full bg-[#3A38DE] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-200"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}