import React from 'react';

const trends = [
    { name: 'React', count: '1.2k', trend: 'up', icon: 'fa-react', color: 'from-blue-400 to-blue-600' },
    { name: 'Next.js', count: '850', trend: 'up', icon: 'fa-n', color: 'from-gray-700 to-black' },
    { name: 'Python', count: '2.4k', trend: 'up', icon: 'fa-python', color: 'from-yellow-400 to-blue-500' },
    { name: 'Rust', count: '310', trend: 'up', icon: 'fa-rust', color: 'from-orange-400 to-red-600' },
];

export default function TechTrends() {
  return (
    <div className="flex flex-wrap gap-6 items-center">
      <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em] lg:rotate-180 lg:[writing-mode:vertical-lr]">Trending Stats</p>
      <div className="flex flex-1 gap-4 overflow-x-auto no-scrollbar py-2">
        {trends.map((tech) => (
          <div key={tech.name} className="flex-1 min-w-[180px] bg-white p-5 rounded-3xl border border-gray-50 shadow-sm flex items-center justify-between hover:scale-[1.02] transition-transform">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-white shadow-lg shadow-gray-200/50`}>
                <i className={`fa-brands ${tech.icon} text-sm`}></i>
              </div>
              <div>
                <p className="text-[10px] font-black text-[#08075C] uppercase tracking-tighter">{tech.name}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-400">{tech.count}</span>
                  <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">↑ Hot</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}