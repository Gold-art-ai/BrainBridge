export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group flex flex-col overflow-hidden h-full">
      {/* 1. Image Section */}
      <div className="relative h-32 w-full bg-gray-100 overflow-hidden">
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
            <i className="fa-solid fa-image text-gray-200 text-2xl"></i>
          </div>
        )}
        {/* Overlay Badge */}
        <div className="absolute top-3 left-3">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-sm border border-white shadow-sm text-[9px] font-black uppercase tracking-wider text-[#08075C]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3A38DE]"></span>
            {project.status}
          </span>
        </div>
      </div>

      {/* 2. Content Section */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="text-sm font-bold text-[#08075C] group-hover:text-[#3A38DE] transition-colors truncate">
            {project.name}
          </h4>
          <button className="text-gray-300 hover:text-gray-500">
            <i className="fa-solid fa-ellipsis-vertical text-[10px]"></i>
          </button>
        </div>
        
        <p className="text-gray-500 text-[11px] line-clamp-2 leading-normal mb-3 h-8">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tech.map((tag) => (
            <span key={tag} className="text-[9px] font-medium text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
              {tag}
            </span>
          ))}
        </div>

        {/* 3. Footer Section */}
        <div className="mt-auto pt-3 border-t border-gray-50 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              <div className="w-5 h-5 rounded-md bg-[#08075C] flex items-center justify-center text-[6px] text-white border border-white">
                <i className="fa-solid fa-user"></i>
              </div>
              <div className="w-5 h-5 rounded-md bg-gray-100 flex items-center justify-center text-[6px] text-gray-400 border border-white font-bold">
                +2
              </div>
            </div>
            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">Engaged</span>
          </div>
          
          <button className="text-[10px] font-black text-[#3A38DE] hover:opacity-70 transition-opacity flex items-center gap-1">
            OPEN <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}