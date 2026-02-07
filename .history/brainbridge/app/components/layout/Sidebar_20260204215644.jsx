"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { name: 'Dashboard', icon: 'fa-table-columns', path: '/dashboard' },
  { name: 'Projects', icon: 'fa-diagram-project', path: '/dashboard/projects' },
  { name: 'Favorites', icon: 'fa-star', path: '/dashboard/favorites' },
  { name: 'Inbox', icon: 'fa-envelope', path: '/dashboard/inbox' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 z-50">
      {/* Brand Logo */}
      <div className="p-8">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent w-fit"
          style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE)" }}>
          BrainBridge
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-2xl font-semibold transition-all ${
                isActive 
                ? 'bg-[#F8F9FF] text-[#3A38DE] shadow-sm' 
                : 'text-gray-400 hover:text-[#08075C] hover:bg-gray-50'
              }`}
            >
              <i className={`fa-solid ${item.icon} w-5`}></i>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Bottom */}
      <div className="p-6 border-t border-gray-50">
        <button className="flex items-center gap-4 px-4 py-3 w-full text-gray-400 font-semibold hover:text-red-500 transition-colors">
          <i className="fa-solid fa-right-from-bracket w-5"></i>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}