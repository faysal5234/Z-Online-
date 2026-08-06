import React, { useState } from 'react';
import { Package, Plus, Search, Router, Cpu, Zap, List } from 'lucide-react';

export const InventoryManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stock' | 'assigned'>('stock');

  const stockItems = [
    { id: 1, name: 'XPON ONU (Dual Band)', category: 'ONU', quantity: 45, unit: 'pcs', alertLine: 10 },
    { id: 2, name: 'EPON ONU (Single Band)', category: 'ONU', quantity: 12, unit: 'pcs', alertLine: 15 },
    { id: 3, name: 'TP-Link Archer C54', category: 'Router', quantity: 28, unit: 'pcs', alertLine: 5 },
    { id: 4, name: 'Netis W1 Router', category: 'Router', quantity: 5, unit: 'pcs', alertLine: 10 },
    { id: 5, name: 'Fiber Drop Cable (2 Core)', category: 'Cable', quantity: 1500, unit: 'meters', alertLine: 500 },
    { id: 6, name: '1:8 PLC Splitter', category: 'Splitter', quantity: 18, unit: 'pcs', alertLine: 5 },
  ];

  const assignedItems = [
    { id: 1, user: 'Rakib Hasan', userId: 'rakib_hasan', item: 'XPON ONU (Dual Band)', mac: '00:1A:2B:3C:4D', dateAssigned: '2026-07-15' },
    { id: 2, user: 'Sabbir Ahmed', userId: 'sabbir_ahmed', item: 'Netis W1 Router', mac: 'AA:BB:CC:DD:EE', dateAssigned: '2026-06-20' },
    { id: 3, user: 'Mahmudul Joy', userId: 'mahmud_joy', item: 'EPON ONU (Single Band)', mac: '11:22:33:44:55', dateAssigned: '2026-08-01' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden font-sans h-full flex flex-col">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Package className="w-4 h-4 text-emerald-600" />
          Hardware Inventory Management
        </h2>
        <div className="flex bg-slate-200 p-0.5 rounded-lg">
            <button 
                onClick={() => setActiveTab('stock')}
                className={`px-3 py-1 text-[11px] font-bold rounded-md uppercase tracking-wider transition ${activeTab === 'stock' ? 'bg-white shadow text-emerald-700' : 'text-slate-500 hover:text-slate-800'}`}
            >
                In Stock
            </button>
            <button 
                onClick={() => setActiveTab('assigned')}
                className={`px-3 py-1 text-[11px] font-bold rounded-md uppercase tracking-wider transition ${activeTab === 'assigned' ? 'bg-white shadow text-emerald-700' : 'text-slate-500 hover:text-slate-800'}`}
            >
                Assigned to Clients
            </button>
        </div>
      </div>

      <div className="p-4 flex-1 overflow-auto custom-scrollbar">
        {activeTab === 'stock' && (
            <div>
                <div className="flex justify-between items-center mb-4">
                    <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Search inventory..." 
                            className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-emerald-400 w-64"
                        />
                    </div>
                    <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider transition flex items-center gap-1.5 shadow-sm">
                        <Plus className="w-3.5 h-3.5" /> Add Stock Item
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {stockItems.map(item => {
                        const isLow = item.quantity <= item.alertLine;
                        return (
                            <div key={item.id} className={`border rounded-lg p-4 transition-colors ${isLow ? 'border-red-200 bg-red-50/30' : 'border-slate-200 bg-white hover:border-emerald-300'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className={`p-2 rounded-md ${
                                        item.category === 'ONU' ? 'bg-purple-100 text-purple-600' : 
                                        item.category === 'Router' ? 'bg-blue-100 text-blue-600' : 
                                        'bg-amber-100 text-amber-600'
                                    }`}>
                                        {item.category === 'ONU' && <Cpu className="w-4 h-4" />}
                                        {item.category === 'Router' && <Router className="w-4 h-4" />}
                                        {item.category !== 'ONU' && item.category !== 'Router' && <Zap className="w-4 h-4" />}
                                    </div>
                                    {isLow && (
                                        <span className="bg-red-100 text-red-600 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded">Low Stock</span>
                                    )}
                                </div>
                                <h3 className="text-sm font-bold text-slate-800 leading-tight mb-1">{item.name}</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-3">Cat: {item.category}</p>
                                <div className="flex items-end justify-between">
                                    <div>
                                        <span className={`text-2xl font-black ${isLow ? 'text-red-600' : 'text-slate-800'}`}>{item.quantity}</span>
                                        <span className="text-xs text-slate-500 font-bold ml-1">{item.unit}</span>
                                    </div>
                                    <button className="text-[10px] text-emerald-600 font-bold uppercase hover:bg-emerald-50 px-2 py-1 rounded transition">Update Stock</button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        )}

        {activeTab === 'assigned' && (
            <div>
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50">
                        <tr className="text-[10px] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                            <th className="px-4 py-3">Client Details</th>
                            <th className="px-4 py-3">Hardware Item</th>
                            <th className="px-4 py-3">MAC / Serial</th>
                            <th className="px-4 py-3">Assigned Date</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {assignedItems.map(assigned => (
                            <tr key={assigned.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-4 py-3">
                                    <div className="font-bold text-slate-800">{assigned.user}</div>
                                    <div className="text-xs text-slate-500 font-mono">{assigned.userId}</div>
                                </td>
                                <td className="px-4 py-3 font-bold text-slate-700">
                                    {assigned.item}
                                </td>
                                <td className="px-4 py-3 font-mono text-xs text-slate-500">
                                    {assigned.mac}
                                </td>
                                <td className="px-4 py-3 text-xs text-slate-500">
                                    {assigned.dateAssigned}
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <button className="text-[10px] text-red-600 font-bold uppercase bg-red-50 hover:bg-red-100 px-2 py-1 rounded transition">Return to Stock</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </div>
    </div>
  );
};
