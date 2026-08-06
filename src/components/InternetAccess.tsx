import React, { useState, useEffect } from 'react';
import { Router, Globe, Shield, RefreshCw, Link2, DownloadCloud } from 'lucide-react';

export const InternetAccess: React.FC = () => {
  const [logs, setLogs] = useState([
    { id: 1, time: new Date().toISOString(), type: 'CCR_BIND', mac: '00:1A:2B:3C:4D:5E', message: 'CCR auto-bind complete. IP assigned.' },
    { id: 2, time: new Date(Date.now() - 15000).toISOString(), type: 'OLT_SYNC', mac: '11:22:33:44:55:66', message: 'OLT PON access synchronized. Internet active.' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newMac = Array.from({ length: 6 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()).join(':');
      const isCCR = Math.random() > 0.5;
      
      const newLog = {
        id: Date.now(),
        time: new Date().toISOString(),
        type: isCCR ? 'CCR_BIND' : 'OLT_SYNC',
        mac: newMac,
        message: isCCR 
            ? `CCR auto-bind verified for ${newMac}. Access granted.` 
            : `OLT PON access synchronized for ${newMac}. PPPoE up.`
      };

      setLogs(prev => [newLog, ...prev].slice(0, 30)); // Keep last 30 logs
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden font-sans">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Globe className="w-4 h-4 text-teal-600" />
          Internet Access Gateway & Sync Logs
        </h2>
        <div className="flex items-center gap-2">
            <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" />
                Live Sync
            </span>
        </div>
      </div>

      <div className="p-0">
        <div className="bg-slate-800 text-green-400 p-4 font-mono text-xs overflow-y-auto max-h-[500px]">
          {logs.map((log) => (
            <div key={log.id} className="mb-2 pb-2 border-b border-slate-700/50 flex gap-3 hover:bg-slate-700/30 p-1 rounded">
                <div className="text-slate-400 shrink-0 mt-0.5">
                    {new Date(log.time).toLocaleTimeString()}
                </div>
                <div>
                    <div className="flex items-center gap-1 mb-1">
                        {log.type === 'CCR_BIND' ? (
                            <span className="text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider flex items-center gap-1">
                                <Link2 className="w-3 h-3" /> CCR BIND
                            </span>
                        ) : (
                            <span className="text-fuchsia-400 bg-fuchsia-400/10 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider flex items-center gap-1">
                                <DownloadCloud className="w-3 h-3" /> OLT SYNC
                            </span>
                        )}
                        <span className="text-yellow-300 ml-2 font-bold">{log.mac}</span>
                    </div>
                    <div className="text-slate-300">
                        {log.message}
                    </div>
                </div>
            </div>
          ))}
          {logs.length === 0 && (
              <div className="text-slate-500 text-center py-8">Waiting for internet access logs...</div>
          )}
        </div>
      </div>
    </div>
  );
};
