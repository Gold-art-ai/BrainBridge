"use client";
import React from 'react';

export default function TopBar() {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40">
      {/* Search Input */}
      <div className="relative w-96">
        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
        <input 
          type="text" 
          placeholder="Search projects, stack, or partners..." 
          className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 pl-11 pr-4 outline-none focus:border-[#3A38DE] focus:ring-1 focus:ring-[#3A38DE] transition-all text-sm"
        />
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-6">
        {/* Language & Notifications */}
        <div className="flex items-center gap-3 border-r border-gray-100 pr-6">
          <button className="text-xs font-bold text-gray-500 hover:text-[#3A38DE]">EN</button>
          <button className="relative w-10 h-10 rounded-xl hover:bg-gray-50 transition-colors text-gray-400">
            <i className="fa-regular fa-bell"></i>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#3A38DE] rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* User Profile Summary */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-[#08075C]">Gold Developer</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Admin Account</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-[#08075C] to-[#3A38DE] rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
            G
          </div>
          <i className="fa-solid fa-chevron-down text-[10px] text-gray-400 group-hover:text-[#3A38DE] transition-colors"></i>
        </div>
      </div>
    </header>
  );
}