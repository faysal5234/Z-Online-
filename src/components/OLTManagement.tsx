import React, { useState, useEffect } from 'react';
import { Search, Database, RefreshCw, CheckCircle, XCircle, Activity, Link as LinkIcon, Cpu } from 'lucide-react';

export const OLTManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [ponDevices, setPonDevices] = useState([
    { id: 1, mac: '00:1A:2B:3C:4D:5E', status: 'Online', pon: 'PON1', lastSync: new Date().toISOString(), txPower: '-23.5 dBm', rxPower: '-21.1 dBm' },
    { id: 2, mac: 'AA:BB:CC:DD:EE:FF', status: 'Offline', pon: 'PON2', lastSync: new Date(Date.now() - 3600000).toISOString(), txPower: 'N/A', rxPower: 'N/A' },
    { id: 3, mac: '11:22:33:44:55:66', status: 'Online', pon: 'PON1', lastSync: new Date().toISOString(), txPower: '-19.2 dBm', rxPower: '-20.5 dBm' },
    { id: 4, mac: '77:88:99:AA:BB:CC', status: 'Online', pon: 'PON3', lastSync: new Date().toISOString(), txPower: '-22.0 dBm', rxPower: '-22.8 dBm' },
  ]);

  // Simulate auto discovery of new MAC addresses (automatic list)
  useEffect(() => {
    const interval = setInterval(() => {
      const newMac = Array.from({ length: 6 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()).join(':');
      const randomPon = `PON${Math.floor(Math.random() * 4) + 1}`;
      
      setPonDevices(prev => {
        // Keep list to max 20 for memory
        const next = [{ 
          id: Date.now(), 
          mac: newMac, 
          status: 'Online', 
          pon: randomPon, 
          lastSync: new Date().toISOString(), 
          txPower: `-${(Math.random() * 10 + 15).toFixed(1)} dBm`,
          rxPower: `-${(Math.random() * 10 + 15).toFixed(1)} dBm`
        }, ...prev];
        return next.slice(0, 20);
      });
    }, 8000); // Every 8 seconds
    return () => clearInterval(interval);
  }, []);

  const filteredDevices = ponDevices.filter(d => 
    d.mac.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.pon.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden font-sans">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Database className="w-4 h-4 text-teal-600" />
          OLT Management (Live Sync)
        </h2>
        
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search MAC or PON (e.g. PON1)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 border border-gray-300 rounded-md text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest flex items-center gap-1 bg-teal-50 px-2 py-1 rounded">
                <RefreshCw className="w-3 h-3 animate-spin" />
                Auto-discovering active ONUs...
            </span>
            <span className="text-xs font-semibold text-gray-500">
                Total Listed: {ponDevices.length}
            </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-200 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <th className="pb-2 px-2">PON Port</th>
                <th className="pb-2 px-2">MAC Address</th>
                <th className="pb-2 px-2">Status</th>
                <th className="pb-2 px-2">Optical Tx/Rx</th>
                <th className="pb-2 px-2">Last Sync</th>
                <th className="pb-2 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {filteredDevices.map(device => (
                <tr key={device.id} className="border-b border-gray-100 hover:bg-slate-50 group">
                  <td className="py-2.5 px-2 font-bold text-teal-700 bg-teal-50/30">
                    <div className="flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-teal-500" />
                        {device.pon}
                    </div>
                  </td>
                  <td className="py-2.5 px-2 font-mono font-black text-slate-700">{device.mac}</td>
                  <td className="py-2.5 px-2">
                    {device.status === 'Online' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 text-[10px] font-black uppercase tracking-widest bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        <CheckCircle className="w-3 h-3" /> Online
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-600 text-[10px] font-black uppercase tracking-widest bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                        <XCircle className="w-3 h-3" /> Offline
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-2 font-mono text-gray-500 text-[10px]">
                    <div className="flex items-center gap-2">
                        <span className="text-orange-600 font-bold" title="Tx Power">{device.txPower}</span>
                        <span className="text-blue-600 font-bold" title="Rx Power">{device.rxPower}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-2 text-gray-400 font-mono text-[10px]">
                    {new Date(device.lastSync).toLocaleTimeString()}
                  </td>
                  <td className="py-2.5 px-2 text-right">
                    <button
                        onClick={() => alert(`Bound ${device.mac} to PPPoE user from OLT.`)}
                        className="bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-500 p-1.5 rounded shadow-sm transition flex items-center gap-1 ml-auto"
                        title="Auto Bind CCR"
                    >
                        <LinkIcon className="w-3 h-3" />
                        <span className="text-[9px] font-bold uppercase tracking-wider">CCR Bind</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDevices.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400 text-sm">
                    No devices found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
