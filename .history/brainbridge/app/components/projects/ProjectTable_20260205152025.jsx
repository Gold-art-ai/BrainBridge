import React from 'react';
import Link from 'next/link';

export default function ProjectTable({ projects, onDelete }) {
  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-50 bg-gray-50/50">
            <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Project Name</th>
            <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Phase</th>
            <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Stack</th>
            <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Team</th>
            <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {projects.map((proj) => (
            <tr key={proj.id} className="hover:bg-blue-50/30 transition-colors group">
              <td className="px-8 py-6">
                <p className="text-sm font-bold text-[#08075C]">{proj.name}</p>
                <p className="text-[10px] text-gray-400 italic mt-0.5">{proj.category}</p>
              </td>
              <td className="px-6 py-6">
                <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-tight ${
                  proj.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-[#3A38DE]'
                }`}>
                  {proj.status}
                </span>
              </td>
              <td className="px-6 py-6">
                <div className="flex gap-1">
                  {proj.tech?.slice(0, 2).map(t => (
                    <span key={t} className="text-[10px] text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded-md">{t}</span>
                  ))}
                </div>
              </td>
              <td className="px-6 py-6">
                <div className="flex items-center gap-1 text-[#08075C] font-bold text-xs">
                  <i className="fa-solid fa-users text-[10px] text-gray-300"></i>
                  {proj.members?.length || 1}
                </div>
              </td>
              <td className="px-8 py-6 text-right space-x-3">
                <Link href={`/dashboard/projects/${proj.id}`} className="text-[#3A38DE] hover:underline text-[10px] font-black uppercase">View</Link>
                <button onClick={() => onDelete(proj.id)} className="text-red-400 hover:text-red-600 text-[10px] font-black uppercase">Archive</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}