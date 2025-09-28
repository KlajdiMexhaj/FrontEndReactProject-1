import React from 'react';
import { View } from '../types';
import { NAV_ITEMS, LogoIcon, LogoutIcon } from '../constants';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onLogout }) => {
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-800 border-r border-slate-700 p-6">
      <div className="flex items-center gap-3 text-2xl font-bold text-white mb-10">
        <LogoIcon className="h-8 w-8 text-cyan-400" />
        GymGenius
      </div>
      <nav className="flex flex-col gap-2 flex-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ease-in-out
              ${currentView === item.id 
                ? 'bg-cyan-500 text-white shadow-lg' 
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
          >
            <item.icon className="h-6 w-6" />
            <span>{item.label}</span>
          </button>
        ))}
         <button
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-700 hover:text-white mt-auto transition-all duration-200 ease-in-out"
          >
            <LogoutIcon className="h-6 w-6" />
            <span>Logout</span>
          </button>
      </nav>
      <div className="mt-6 text-center text-xs text-slate-500">
        <p>&copy; 2024 GymGenius. All rights reserved.</p>
        <p>Powered by AI</p>
      </div>
    </aside>
  );
};

export default Sidebar;
