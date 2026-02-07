export default function ProjectCard({ project }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group flex flex-col h-full">
      {/* Top Row: Status and Options */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8F9FF] border border-blue-50">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3A38DE]"></span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#3A38DE]">
            {project.status}
          </span>
        </div>
        <button className="text-gray-300 hover:text-[#08075C] transition-colors">
          <i className="fa-solid fa-ellipsis text-xs"></i>
        </button>
      </div>
      
      {/* Content */}
      <div className="flex-1">
        <h4 className="text-base font-bold text-[#08075C] mb-1 group-hover:text-[#3A38DE] transition-colors">
          {project.name}
        </h4>
        <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed mb-4">
          {project.description}
        </p>
      </div>

      {/* Tech Stack - Clean Minimal Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.slice(0, 3).map((tag) => (
          <span key={tag} className="text-[9px] font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer: Collaborators and Action */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-50 mt-auto">
        <div className="flex -space-x-1.5">
          {[1, 2].map((i) => (
            <div key={i} className="w-6 h-6 rounded-lg border-2 border-white bg-[#08075C] flex items-center justify-center text-[7px] text-white">
              <i className="fa-solid fa-user"></i>
            </div>
          ))}
          <div className="w-6 h-6 rounded-lg border-2 border-white bg-gray-100 flex items-center justify-center text-[7px] text-gray-400 font-bold">
            +3
          </div>
        </div>
        
        <button className="text-[11px] font-bold text-[#3A38DE] flex items-center gap-1 hover:opacity-70 transition-opacity">
          VIEW <i className="fa-solid fa-arrow-right-long"></i>
        </button>
      </div>
    </div>
  );
}