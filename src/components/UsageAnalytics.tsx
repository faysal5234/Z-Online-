import React, { useState } from 'react';
import { BarChart3, Activity, Users, Download, Filter, ArrowUp, ArrowDown } from 'lucide-react';
import { useISP } from '../context/ISPContext';

export const UsageAnalytics: React.FC = () => {
  const { users } = useISP();
  const [searchQuery, setSearchQuery] = useState('');

  // Generate some mock historical data for active users
  const analyticsData = users.map(u => ({
    ...u,
    totalDownloaded: (Math.random() * 500 + 50).toFixed(1), // GB
    totalUploaded: (Math.random() * 100 + 10).toFixed(1), // GB
    avgDailyUsage: (Math.random() * 15 + 2).toFixed(1), // GB/day
    peakHour: `${Math.floor(Math.random() * 12 + 1)}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
    trend: Math.random() > 0.5 ? 'up' : 'down'
  }));

  const filteredData = analyticsData.filter(u => 
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.pppoeUser.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden font-sans h-full flex flex-col">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-purple-600" />
          Bandwidth Usage Analytics
        </h2>
        <div className="flex items-center gap-3">
            <div className="relative">
                <Filter className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Filter user..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-purple-400 w-48"
                />
            </div>
            <button className="flex items-center gap-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider transition">
                <Download className="w-3.5 h-3.5" />
                Export Data
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 shrink-0 bg-slate-50/50 border-b border-slate-100">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Total Network Traffic (30 Days)</p>
                <h3 className="text-2xl font-black text-slate-800">124.5 <span className="text-sm text-slate-500 font-bold">TB</span></h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                <Activity className="w-5 h-5" />
            </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Avg Daily Usage Per User</p>
                <h3 className="text-2xl font-black text-slate-800">8.2 <span className="text-sm text-slate-500 font-bold">GB/day</span></h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <Users className="w-5 h-5" />
            </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Top Heavy Downloader</p>
                <h3 className="text-sm font-black text-slate-800">Rakib Hasan</h3>
                <p className="text-xs text-red-500 font-bold mt-0.5">540.2 GB this month</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                <ArrowDown className="w-5 h-5" />
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar p-0">
        <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 sticky top-0 z-10">
                <tr className="text-[10px] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="px-4 py-3">Subscriber</th>
                    <th className="px-4 py-3">Package</th>
                    <th className="px-4 py-3 text-right">Total Downloaded</th>
                    <th className="px-4 py-3 text-right">Total Uploaded</th>
                    <th className="px-4 py-3 text-right">Avg Daily</th>
                    <th className="px-4 py-3 text-center">Usage Trend</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {filteredData.map(user => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-3">
                            <div className="font-bold text-slate-800">{user.fullName}</div>
                            <div className="text-xs text-slate-500 font-mono">{user.pppoeUser}</div>
                        </td>
                        <td className="px-4 py-3">
                            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-bold border border-slate-200">{user.package}</span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-blue-700">
                            {user.totalDownloaded} GB
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-teal-700">
                            {user.totalUploaded} GB
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-slate-600">
                            {user.avgDailyUsage} GB/d
                        </td>
                        <td className="px-4 py-3 text-center">
                            {user.trend === 'up' ? (
                                <span className="inline-flex items-center text-red-500 bg-red-50 px-1.5 py-0.5 rounded text-[10px] font-bold">
                                    <ArrowUp className="w-3 h-3 mr-0.5" /> +12%
                                </span>
                            ) : (
                                <span className="inline-flex items-center text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] font-bold">
                                    <ArrowDown className="w-3 h-3 mr-0.5" /> -4%
                                </span>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};
