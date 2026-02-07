import React from 'react';

export default function PublicProjectCard({ project }) {
  return (
    <div className="group relative">
      {/* Dynamic Hover Gradient Backdrop */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-[#3A38DE] to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 blur-sm transition duration-500"></div>
      
      <div className="relative bg-white rounded-[2.3rem] overflow-hidden border border-gray-50 flex flex-col h-full shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
        
        {/* Image / Header Area */}
        <div className="relative h-60 overflow-hidden">
          <img 
            src={project.image} 
            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
            alt={project.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08075C]/80 via-transparent to-transparent"></div>
          
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">
              {project.category}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-xl font-black text-white uppercase tracking-tight group-hover:translate-x-1 transition-transform">
              {project.name}
            </h3>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8 flex-1 flex flex-col">
          <p className="text-gray-400 text-[11px] leading-relaxed font-medium mb-8">
            {project.description}
          </p>

          <div className="mt-auto space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-[10px] font-black text-[#08075C] border border-gray-100 shadow-inner">
                  {project.creator[0]}
                </div>
                <div>
                  <p className="text-[9px] font-black text-[#08075C] uppercase tracking-wider">{project.creator}</p>
                  <p className="text-[8px] text-gray-300 font-bold uppercase">Lead Architect</p>
                </div>
              </div>
              <div className="flex gap-1">
                {project.tech.slice(0, 2).map(t => (
                   <span key={t} className="text-[7px] font-black text-[#3A38DE] bg-blue-50/50 px-2 py-1 rounded-md uppercase border border-blue-100/50">{t}</span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <div className="flex gap-4">
                <button className="flex items-center gap-2 group/btn">
                  <i className="fa-solid fa-heart text-[10px] text-gray-200 group-hover/btn:text-red-500 transition-colors"></i>
                  <span className="text-[10px] font-black text-gray-400 group-hover/btn:text-[#08075C]">{project.likes}</span>
                </button>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-eye text-[10px] text-gray-200"></i>
                  <span className="text-[10px] font-black text-gray-400">{project.views}</span>
                </div>
              </div>
              
              <button className="text-[9px] font-black uppercase text-[#3A38DE] tracking-[0.2em] group/link flex items-center gap-2">
                Init Project
                <i className="fa-solid fa-arrow-right-long group-hover/link:translate-x-1 transition-transform"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}