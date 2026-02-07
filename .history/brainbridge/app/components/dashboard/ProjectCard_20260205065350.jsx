export default function ProjectCard({ project }) {
  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
      {/* Decorative Blueprint Accent */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#08075C] to-[#3A38DE]"></div>

      <div className="flex justify-between items-start mb-4">
        <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-[#F8F9FF] text-[#3A38DE] border border-blue-50">
          <i className="fa-solid fa-circle-dot text-[8px] animate-pulse"></i>
          {project.status}
        </span>
        <button className="w-8 h-8 rounded-full hover:bg-gray-50 flex items-center justify-center text-gray-300 hover:text-[#08075C] transition-colors">
          <i className="fa-solid fa-ellipsis-vertical"></i>
        </button>
      </div>
      
      <h4 className="text-xl font-bold text-[#08075C] mb-2 flex items-center gap-2">
        <i className="fa-solid fa-folder-open text-[#3A38DE] text-lg opacity-80"></i>
        {project.name}
      </h4>
      
      <p className="text-gray-400 text-sm line-clamp-2 mb-4 font-medium leading-relaxed">
        {project.description}
      </p>

      {/* Tech Stack Icons/Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tag) => (
          <span key={tag} className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
            <i className="fa-solid fa-microchip text-[8px] text-[#3A38DE]"></i>
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2 text-gray-400">
           <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full border-2 border-white bg-[#08075C] flex items-center justify-center text-[8px] text-white">
                <i className="fa-solid fa-user"></i>
              </div>
              <div className="w-7 h-7 rounded-full border-2 border-white bg-[#3A38DE] flex items-center justify-center text-[8px] text-white">
                <i className="fa-solid fa-user-plus"></i>
              </div>
           </div>
           <span className="text-[10px] font-bold uppercase tracking-tighter">Collaborators</span>
        </div>
        
        <button className="flex items-center gap-2 text-sm font-bold text-[#3A38DE] group-hover:gap-3 transition-all">
          Details
          <i className="fa-solid fa-arrow-right-long"></i>
        </button>
      </div>
    </div>
  );
}