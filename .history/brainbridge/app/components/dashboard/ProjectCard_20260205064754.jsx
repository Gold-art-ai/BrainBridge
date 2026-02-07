export default function ProjectCard({ project }) {
  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group border-l-4 border-l-[#3A38DE]">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 text-[#3A38DE]">
          {project.status}
        </span>
        <i className="fa-solid fa-ellipsis-vertical text-gray-300 group-hover:text-gray-600 cursor-pointer"></i>
      </div>
      
      <h4 className="text-xl font-bold text-[#08075C] mb-2">{project.name}</h4>
      <p className="text-gray-400 text-sm line-clamp-2 mb-4 font-medium">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tag) => (
          <span key={tag} className="text-[10px] font-bold text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-50">
        <div className="flex -space-x-2">
           {[1,2,3].map(i => (
             <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500">
               {i}
             </div>
           ))}
        </div>
        <button className="text-sm font-bold text-[#3A38DE] group-hover:translate-x-1 transition-transform">
          View Details <i className="fa-solid fa-arrow-right ml-1"></i>
        </button>
      </div>
    </div>
  );
}