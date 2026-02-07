"use client";
import React, { useState, useEffect } from 'react';
import { Heart, Eye, ArrowUpRight } from "lucide-react";

export default function PublicProjectCard({ project }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorited_ids") || "[]");
    setIsFavorite(favs.includes(project.id));
  }, [project.id]);

  const toggleFavorite = (e) => {
    e.preventDefault(); // Prevents navigation to Project View
    e.stopPropagation();

    const favs = JSON.parse(localStorage.getItem("favorited_ids") || "[]");
    let updatedFavs;

    if (favs.includes(project.id)) {
      updatedFavs = favs.filter(id => id !== project.id);
      setIsFavorite(false);
    } else {
      updatedFavs = [...favs, project.id];
      setIsFavorite(true);
    }

    localStorage.setItem("favorited_ids", JSON.stringify(updatedFavs));
  };

  return (
    <div className="group relative bg-white rounded-3xl p-4 border border-gray-100 hover:shadow-xl transition-all duration-500">
      {/* Image Section */}
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-gray-50">
        <img 
          src={project.image} 
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Heart Overlay */}
        <button 
          onClick={toggleFavorite}
          className={`absolute top-4 right-4 p-2.5 rounded-xl backdrop-blur-md transition-all ${
            isFavorite 
            ? "bg-red-500 text-white shadow-lg" 
            : "bg-white/80 text-gray-400 hover:text-red-500 shadow-sm"
          }`}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Content */}
      <div className="px-2 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black text-[#7F56D9] uppercase tracking-widest bg-[#7F56D9]/5 px-2 py-1 rounded-md">
            {project.category}
          </span>
          <span className="text-[10px] text-gray-400 font-bold">{project.date}</span>
        </div>

        <h3 className="text-xl font-black text-[#101828] group-hover:text-[#3A38DE] transition-colors line-clamp-1">
          {project.name}
        </h3>
        
        <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed font-medium">
          {project.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] text-[#08075C] font-black border border-gray-200 uppercase">
              {project.creator?.charAt(0)}
            </div>
            <span className="text-[10px] font-bold text-gray-600">{project.creator}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <div className="flex items-center gap-1.5">
              <Eye size={14} />
              <span className="text-[10px] font-bold">{project.views || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}