import React from 'react';
import { useISP } from '../context/ISPContext';
import { Users, Wifi, Wallet, AlertTriangle, TrendingUp, CheckCircle2 } from 'lucide-react';

export const StatsCards: React.FC = () => {
  const { users, collections, setActiveView } = useISP();

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'Online' || u.status === 'Active').length;
  const expiredUsers = users.filter(u => u.status === 'Expired' || u.status === 'Disabled').length;
  
  // Calculate total collection amount
  const totalRevenue = collections.reduce((acc, c) => acc + c.amount, 0);

  // Today's collection
  const todayStr = new Date().toISOString().split('T')[0];
  const todayRevenue = collections
    .filter(c => c.date.startsWith(todayStr))
    .reduce((acc, c) => acc + c.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
      
      {/* 1. BLUE CARD: Total Customers (Informational) */}
      <div 
        onClick={() => setActiveView('All')}
        className="bg-white rounded border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group"
      >
        <div className="absolute right-0 top-0 w-12 h-12 bg-blue-50 rounded-bl-full -mr-6 -mt-6 group-hover:scale-150 transition-transform duration-500"></div>
        <div className="flex justify-between relative z-10">
          <div>
            <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-0.5">Total Customers</p>
            <h3 className="text-2xl font-black text-slate-800 leading-tight">{totalUsers}</h3>
          </div>
          <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 text-[10px] text-gray-500 font-semibold flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-blue-500" />
          <span>100% Account Management</span>
        </div>
      </div>

      {/* 2. GREEN CARD: Active Sessions (Health) */}
      <div 
        onClick={() => setActiveView('Online')}
        className="bg-gradient-to-br from-teal-800 to-teal-900 rounded border border-teal-700 p-3 shadow-md cursor-pointer relative overflow-hidden group"
      >
        <div className="absolute right-0 top-0 w-16 h-16 bg-teal-700/50 rounded-bl-full -mr-8 -mt-8 group-hover:scale-125 transition-transform duration-500"></div>
        <div className="flex justify-between relative z-10">
          <div>
            <p className="text-[9px] text-teal-300 font-bold uppercase tracking-wider mb-0.5">Active Sessions</p>
            <h3 className="text-2xl font-black text-white leading-tight">{activeUsers}</h3>
          </div>
          <div className="w-8 h-8 rounded bg-teal-950/50 text-teal-300 flex items-center justify-center shadow-inner">
            <Wifi className="w-4 h-4 animate-pulse" />
          </div>
        </div>
        <div className="mt-2 text-[10px] text-teal-100 font-semibold flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-teal-300" />
          <span>99.8% Network Health</span>
        </div>
      </div>

      {/* 3. YELLOW CARD: Revenue Collection */}
      <div 
        onClick={() => setActiveView('Collector')}
        className="bg-white rounded border border-yellow-300 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group"
      >
        <div className="absolute left-0 bottom-0 w-full h-1 bg-yellow-400"></div>
        <div className="flex justify-between relative z-10">
          <div>
            <p className="text-[9px] text-yellow-600 font-bold uppercase tracking-wider mb-0.5">Total Revenue</p>
            <h3 className="text-2xl font-black text-slate-800 leading-tight">৳ {totalRevenue.toLocaleString()}</h3>
          </div>
          <div className="w-8 h-8 rounded bg-yellow-100 text-yellow-600 flex items-center justify-center">
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 text-[10px] text-gray-500 font-semibold flex items-center gap-1">
          <span className="text-yellow-600 font-black">Today: ৳ {todayRevenue.toLocaleString()}</span>
        </div>
      </div>

      {/* 4. RED CARD: Critical Alerts / Expired Users */}
      <div 
        onClick={() => setActiveView('Expired')}
        className="bg-white rounded border border-red-200 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group"
      >
        <div className="flex justify-between relative z-10">
          <div>
            <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider mb-0.5">Today Expire / Alerts</p>
            <h3 className="text-2xl font-black text-red-600 leading-tight">{expiredUsers}</h3>
          </div>
          <div className="w-8 h-8 rounded bg-red-100 text-red-500 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4 animate-bounce" />
          </div>
        </div>
        <div className="mt-2 text-[10px] text-red-500 font-bold uppercase tracking-wider flex items-center gap-1">
          <span>Expired / Unpaid Accounts</span>
        </div>
      </div>

    </div>
  );
};
