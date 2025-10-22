import React from 'react';
import type { ViewType } from '../types';
import { mockChild } from '../data/mockData';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, theme, toggleTheme }) => {
  const navItems = [
    { id: 'location', label: 'Seguridad y Localización', icon: 'map-pin' },
    { id: 'health', label: 'Gestión de Salud', icon: 'heart-pulse' },
    { id: 'physiology', label: 'Monitoreo Fisiológico', icon: 'activity' },
  ];

  return (
    <div className="w-64 bg-white dark:bg-slate-800 shadow-lg flex flex-col h-full transition-colors duration-300">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-blue-600">S&HK</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Panel de Control</p>
      </div>

      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
        <img src={mockChild.avatarUrl} alt={mockChild.name} className="w-20 h-20 rounded-full border-4 border-slate-200 dark:border-slate-600" />
        <h2 className="mt-2 text-lg font-semibold text-slate-800 dark:text-slate-100">{mockChild.name}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">{mockChild.age} años</p>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as ViewType)}
            className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
              currentView === item.id
                ? 'bg-blue-500 text-white shadow'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <i data-lucide={item.icon} className="w-5 h-5 mr-3"></i>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-700 mt-auto">
        <button 
          onClick={toggleTheme} 
          className="w-full flex items-center justify-center p-2 mb-4 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200"
        >
          <i data-lucide={theme === 'light' ? 'moon' : 'sun'} className="w-5 h-5 mr-2"></i>
          <span>Modo {theme === 'light' ? 'Oscuro' : 'Claro'}</span>
        </button>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
             <i data-lucide="user" className="w-5 h-5 text-slate-600 dark:text-slate-300"></i>
          </div>
          <div className="ml-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Ana Morales</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Tutor</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;