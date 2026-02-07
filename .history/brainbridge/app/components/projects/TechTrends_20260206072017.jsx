"use client";
import React from 'react';
import { TrendingUp, Cpu, Code2, Terminal, Zap } from 'lucide-react';

const trends = [
  { 
    name: 'React', 
    count: '1.2k', 
    icon: <Code2 size={16} />, 
    color: 'text-blue-600', 
    bgColor: 'bg-blue-50' 
  },
  { 
    name: 'Next.js', 
    count: '850', 
    icon: <Zap size={16} />, 
    color: 'text-gray-900', 
    bgColor: 'bg-gray-100' 
  },
  { 
    name: 'Python', 
    count: '2.4k', 
    icon: <Terminal size={16} />, 
    color: 'text-amber-600', 
    bgColor: 'bg-amber-50' 
  },
  { 
    name: 'Rust', 
    count: '310', 
    icon: <Cpu size={16} />, 
    color: 'text-orange-600', 
    bgColor: 'bg-orange-50' 
  },
];

export default function TechTrends() {
  return (
    <div className="flex flex-col gap-6 mb-12">
      <div className="flex items-center gap-2 px-1">
        <TrendingUp size={14} className="text-[#6941C6]" />
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
          Ecosystem Velocity
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trends.map((tech) => (
          <div 
            key={tech.name} 
            className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white hover:border-[#D6BBFB] hover:shadow-sm transition-all cursor-default"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${tech.bgColor} ${tech.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                {tech.icon}
              </div>
              <div>
                <p className="text-xs font-bold text-[#101828]">{tech.name}</p>
                <p className="text-[10px] font-medium text-gray-400">{tech.count} nodes</p>
              </div>
            </div>
            
            <div className="hidden lg:block text-green-500 bg-green-50 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-tighter">
              +12%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}