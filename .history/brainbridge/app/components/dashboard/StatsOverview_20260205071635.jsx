import React from 'react';

const stats = [
  { label: 'Projects', value: '12', growth: '+2', icon: 'fa-rocket', color: '#3A38DE' },
  { label: 'Viewers', value: '1.2k', growth: '+15%', icon: 'fa-chart-line', color: '#08075C' },
  { label: 'Partners', value: '08', growth: '+1', icon: 'fa-handshake', color: '#3A38DE' },
  { label: 'Enterprise', value: '04', growth: '+12%', icon: 'fa-building-shield', color: '#08075C' },
];

export default function StatsOverview() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-[#3A38DE]/20 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            {/* Smaller, sharper icon container */}
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-colors"
              style={{ backgroundColor: `${stat.color}08`, color: stat.color }}
            >
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            
            {/* Compact growth indicator */}
            <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
              <i className="fa-solid fa-caret-up"></i>
              {stat.growth}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] mb-0.5">
              {stat.label}
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-xl font-bold text-[#08075C]">
                {stat.value}
              </h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}