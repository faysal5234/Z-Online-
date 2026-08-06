import React, { useState } from 'react';
import { useISP } from '../context/ISPContext';
import { Fingerprint, Search, ShieldAlert, CheckCircle2, RefreshCw, XCircle, Ban, Zap } from 'lucide-react';
import { AuthLog } from '../types/isp';

export const AuthLogsPanel: React.FC = () => {
  const { authLogs } = useISP();
  const [filterEvent, setFilterEvent] = useState<string>('ALL');
  const [logSearch, setLogSearch] = useState<string>('');

  const filteredLogs = authLogs.filter(log => {
    const matchesEvent = filterEvent === 'ALL' || log.event === filterEvent;
    const matchesSearch = 
      log.username.toLowerCase().includes(logSearch.toLowerCase()) ||
      log.message.toLowerCase().includes(logSearch.toLowerCase()) ||
      (log.ipAddress && log.ipAddress.includes(logSearch));
    return matchesEvent && matchesSearch;
  });

  const getBadgeStyle = (event: AuthLog['event']) => {
    switch (event) {
      case 'SUCCESS':
        return 'bg-emerald-950 text-emerald-400 border-emerald-800';
      case 'PAYMENT_RESTORED':
        return 'bg-blue-950 text-blue-400 border-blue-800';
      case 'FAILED':
        return 'bg-red-950 text-red-400 border-red-800';
      case 'AUTO_DISABLED':
        return 'bg-amber-950 text-amber-400 border-amber-800';
      case 'DISCONNECTED':
        return 'bg-slate-800 text-slate-300 border-slate-700';
      case 'ROUTER_SYNC':
        return 'bg-purple-950 text-purple-400 border-purple-800';
      default:
        return 'bg-slate-900 text-slate-300 border-slate-800';
    }
  };

  return (
    <div className="bg-white rounded border border-gray-200 p-3 shadow-sm relative overflow-hidden flex flex-col h-[340px] font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 mb-2 pb-2 border-b border-gray-100">
        <div>
          <h3 className="text-slate-800 font-bold text-[13px] tracking-wide uppercase flex items-center gap-2">
            <Fingerprint className="w-3.5 h-3.5 text-red-500" />
            <span>Authentication Logs</span>
          </h3>
          <p className="text-[9px] text-gray-500 mt-0.5 uppercase tracking-wider">Real-time RADIUS log events & midnight history</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
          
          <div className="relative flex-1 md:w-40">
            <Search className="w-3 h-3 absolute left-2 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search log..."
              value={logSearch}
              onChange={(e) => setLogSearch(e.target.value)}
              className="w-full bg-slate-50 border border-gray-200 rounded pl-7 pr-2 py-1.5 text-[11px] text-slate-700 placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-inner"
            />
          </div>

          <select
            value={filterEvent}
            onChange={(e) => setFilterEvent(e.target.value)}
            className="bg-slate-50 border border-gray-200 text-slate-700 text-[9px] font-bold uppercase tracking-wider rounded py-1.5 px-2 focus:outline-none focus:border-blue-400 shadow-sm"
          >
            <option value="ALL">All Events</option>
            <option value="SUCCESS">Success</option>
            <option value="PAYMENT_RESTORED">Payment Restored</option>
            <option value="FAILED">Failed</option>
            <option value="AUTO_DISABLED">Auto Disabled</option>
            <option value="ROUTER_SYNC">Router Sync</option>
          </select>

        </div>
      </div>

      {/* Log Entries Table / List */}
      <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
        <div className="space-y-1">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              No authentication logs match your filter.
            </div>
          ) : (
            filteredLogs.map(log => {
              let dotClass = 'bg-gray-400';
              let containerClass = 'bg-slate-50 border-gray-100';
              let textClass = 'text-gray-600';
              
              switch (log.event) {
                case 'SUCCESS':
                case 'PAYMENT_RESTORED':
                  dotClass = 'bg-emerald-500 animate-pulse';
                  containerClass = 'bg-emerald-50/50 border-emerald-100';
                  textClass = 'text-emerald-700';
                  break;
                case 'FAILED':
                case 'AUTO_DISABLED':
                  dotClass = 'bg-red-500';
                  containerClass = 'bg-red-50 border-red-100';
                  textClass = 'text-red-700';
                  break;
                case 'ROUTER_SYNC':
                  dotClass = 'bg-blue-500';
                  containerClass = 'bg-blue-50 border-blue-100';
                  textClass = 'text-blue-700';
                  break;
              }

              return (
                <div 
                  key={log.id} 
                  className={`rounded p-1.5 flex items-center gap-2 border ${containerClass}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`}></span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-[11px] text-slate-800 font-mono tracking-tight">{log.username}</span>
                        {log.ipAddress && <span className="text-[8px] text-gray-400 font-mono">({log.ipAddress})</span>}
                      </div>
                      <span className="text-[8px] text-gray-400 font-bold tracking-widest uppercase shrink-0 ml-2">
                        {log.timestamp}
                      </span>
                    </div>
                    <p className={`text-[9px] font-bold mt-0.5 ${textClass}`}>
                      {log.message}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
};
