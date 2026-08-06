import React, { useState, useEffect } from 'react';
import { useISP } from '../context/ISPContext';
import { 
  RotateCw, 
  Receipt, 
  UserPlus, 
  Router, 
  Search, 
  ShieldCheck, 
  Clock,
  Banknote
} from 'lucide-react';

import { NightModeToggle } from './NightModeToggle';

export const Header: React.FC = () => {
  const { 
    collections, 
    mikrotikConfig, 
    searchQuery, 
    setSearchQuery,
    setIsAddUserModalOpen, 
    setIsBillCollectorOpen,
    triggerMikrotikSync,
    activeView,
    setActiveView
  } = useISP();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate total collection amount
  const totalCollected = collections.reduce((acc, c) => acc + c.amount, 0);

  return (
    <header className="h-[48px] bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 shadow-sm relative z-20 font-sans">
      
      {/* LEFT / SEARCH */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-teal-100 rounded text-teal-800 flex items-center justify-center">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input 
            type="text" 
            placeholder="Search by username, phone..." 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.length > 0 && activeView === 'dashboard') {
                setActiveView('All');
              } else if (e.target.value.length > 0 && activeView === 'AuthLogs') {
                setActiveView('All');
              }
            }}
            className="border-none outline-none text-[12px] font-bold text-slate-700 w-56 placeholder-slate-400 bg-transparent" 
          />
        </div>
      </div>

      {/* RIGHT CONTROLS */}
      <div className="flex items-center gap-3">
        
        {/* Server Status */}
        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded border border-slate-200">
           <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
           <span className="text-[10px] font-black text-slate-700 uppercase tracking-wide">MikroTik API Online</span>
        </div>

        {/* Collection */}
        <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded border border-yellow-200">
           <Banknote className="w-3.5 h-3.5 text-yellow-600" />
           <div className="flex flex-col leading-none">
             <span className="text-[8px] text-yellow-700 font-bold uppercase tracking-wider">Today's Collection</span>
             <span className="text-[11px] font-black text-slate-800">৳ {totalCollected.toLocaleString()}</span>
           </div>
        </div>

        {/* Quick Add User */}
        <button 
          onClick={() => setIsAddUserModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 text-[11px] font-black uppercase tracking-wide rounded flex items-center gap-1.5 shadow-md transition-colors"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Quick Add User</span>
        </button>
        
        {/* Sync Button */}
        <button 
          onClick={triggerMikrotikSync}
          title="Manual Sync with MikroTik Router"
          className="w-8 h-8 rounded bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
           <RotateCw className="w-3.5 h-3.5 text-slate-600" />
        </button>

        <NightModeToggle />

        {/* Admin Avatar */}
        <div className="w-8 h-8 rounded-full bg-teal-800 text-white flex items-center justify-center font-black text-xs border-2 border-white shadow-sm ml-1">
          A
        </div>
      </div>
    </header>
  );
};
