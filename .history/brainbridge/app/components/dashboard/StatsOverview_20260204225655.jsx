import React from 'react';

const stats = [
  { label: 'Projects', value: '12', growth: '+2', icon: 'fa-rocket', color: '#3A38DE' },
  { label: 'Viewers', value: '1.2k', growth: '+15%', icon: 'fa-eye', color: '#08075C' },
  { label: 'Collaborators', value: '08', growth: '+1', icon: 'fa-users', color: '#3A38DE' },
  { label: 'Enterprises', value: '04', growth: '+12%', icon: 'fa-building', color: '#08075C' },
];

export default function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-transform group-hover:scale-110"
              style={{ backgroundColor: `${stat.color}10`, color: stat.color }}
            >
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <span className="text-[10px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-lg">
              {stat.growth}
            </span>
          </div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-bold text-[#08075C] mt-1">{stat.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}