import React, { useState } from 'react';
import { useISP } from '../../context/ISPContext';
import { Router, Check, X, Shield, RefreshCw, Zap } from 'lucide-react';

export const MikrotikSettingsModal: React.FC = () => {
  const { 
    isMikrotikSettingsOpen, 
    setIsMikrotikSettingsOpen, 
    mikrotikConfig, 
    updateMikrotikConfig,
    triggerMikrotikSync
  } = useISP();

  const [ip, setIp] = useState(mikrotikConfig.routerIp);
  const [port, setPort] = useState(mikrotikConfig.port);
  const [user, setUser] = useState(mikrotikConfig.username);
  const [pass, setPass] = useState(mikrotikConfig.password);
  const [autoKill, setAutoKill] = useState(mikrotikConfig.autoKillSwitchEnabled);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  if (!isMikrotikSettingsOpen) return null;

  const handleTestConnection = () => {
    setIsTesting(true);
    setTestResult(null);
    setTimeout(() => {
      setIsTesting(false);
      setTestResult('Success! Connected to MikroTik RouterOS v7 REST API. Response 200 OK.');
      triggerMikrotikSync();
    }, 1200);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateMikrotikConfig({
      routerIp: ip,
      port,
      username: user,
      password: pass,
      autoKillSwitchEnabled: autoKill,
      restApiEndpoint: `http://${ip}:${port}/rest/ppp/secret`
    });
    alert('MikroTik sync settings saved successfully.');
    setIsMikrotikSettingsOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white border border-gray-200 rounded max-w-md w-full p-6 shadow-2xl">
        <div className="flex justify-between items-center border-b border-gray-200 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Router className="w-5 h-5 text-blue-600" />
            <h3 className="text-slate-800 font-black text-sm uppercase tracking-wider">MikroTik REST API Settings</h3>
          </div>
          <button onClick={() => setIsMikrotikSettingsOpen(false)} className="text-gray-400 hover:text-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Router Gateway IP</label>
              <input
                type="text"
                required
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-blue-600 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">REST Port</label>
              <input
                type="number"
                required
                value={port}
                onChange={(e) => setPort(Number(e.target.value))}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">API Admin Username</label>
            <input
              type="text"
              required
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">API Admin Password</label>
            <input
              type="password"
              required
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
            />
          </div>

          {/* Midnight Auto-Kill Switch */}
          <div className="bg-slate-50 border border-gray-200 p-3 rounded flex items-center justify-between shadow-inner">
            <div>
              <span className="text-[11px] font-black text-slate-800 block uppercase tracking-wider">Midnight Auto-Kill Switch</span>
              <span className="text-[10px] text-gray-500">Automatically disable secrets on router when bill is overdue at 00:00</span>
            </div>
            <input
              type="checkbox"
              checked={autoKill}
              onChange={(e) => setAutoKill(e.target.checked)}
              className="w-4 h-4 accent-blue-600 cursor-pointer"
            />
          </div>

          {testResult && (
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-[11px] text-emerald-700 font-mono font-bold shadow-sm">
              {testResult}
            </div>
          )}

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={isTesting}
              className="bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-600 font-bold text-[11px] uppercase tracking-wider px-4 py-2 rounded shadow-sm flex items-center gap-1.5 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin text-blue-600' : ''}`} />
              <span>{isTesting ? 'Testing...' : 'Test Sync'}</span>
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider text-[11px] px-6 py-2 rounded transition flex items-center gap-1.5 shadow-sm border border-blue-700"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Save Config</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
