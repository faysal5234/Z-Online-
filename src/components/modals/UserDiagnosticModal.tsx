import React, { useState, useEffect } from 'react';
import { ISPUser } from '../../types/isp';
import { Activity, X, Wifi, AlertTriangle, Zap, Activity as ActivityIcon, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { playAlertSound } from '../../utils/audio';
import { showToast } from '../../utils/toast';

interface UserDiagnosticModalProps {
  user: ISPUser;
  onClose: () => void;
}

export const UserDiagnosticModal: React.FC<UserDiagnosticModalProps> = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState<'ping' | 'wire' | 'speed' | 'chart'>('chart');
  
  // Simulated Ping Data
  const [pingLog, setPingLog] = useState<string[]>([]);
  const [latencyThreshold, setLatencyThreshold] = useState<number>(100);
  useEffect(() => {
    if (activeTab === 'ping') {
      const interval = setInterval(() => {
        const time = new Date().toLocaleTimeString();
        const latency = Math.floor(Math.random() * (120 - 10) + 10);
        const status = latency > 100 ? 'Request timed out.' : `Reply from 192.168.x.x: bytes=32 time=${latency}ms TTL=64`;
        setPingLog(prev => [...prev.slice(-15), `[${time}] ${status}`]);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeTab, latencyThreshold, user.pppoeUser]);

  // Simulated Wire Status
  const [wireStatus, setWireStatus] = useState<'checking' | 'ok' | 'cut'>('checking');
  useEffect(() => {
    if (activeTab === 'wire') {
      setWireStatus('checking');
      const timer = setTimeout(() => {
        setWireStatus(user.status === 'Offline' ? 'cut' : 'ok');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [activeTab, user.status]);

  // Simulated Speed Test
  const [speedTest, setSpeedTest] = useState({ dl: 0, ul: 0, status: 'idle' });
  const runSpeedTest = () => {
    setSpeedTest({ dl: 0, ul: 0, status: 'running' });
    setTimeout(() => {
      setSpeedTest({ dl: Math.floor(Math.random() * 50) + 10, ul: Math.floor(Math.random() * 20) + 5, status: 'done' });
    }, 2000);
  };

  // Simulated Live Traffic
  const [chartData, setChartData] = useState<{time: string, rx: number, tx: number}[]>([]);
  useEffect(() => {
    if (activeTab === 'chart') {
      const generateData = () => {
        const now = new Date();
        return {
          time: `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`,
          rx: Math.floor(Math.random() * 100),
          tx: Math.floor(Math.random() * 50)
        };
      };
      
      setChartData(Array(20).fill(0).map(() => generateData()));

      const interval = setInterval(() => {
        setChartData(prev => [...prev.slice(1), generateData()]);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeTab, latencyThreshold, user.pppoeUser]);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded shadow-2xl border border-gray-200 w-full max-w-2xl overflow-hidden flex flex-col font-sans">
        
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-200 bg-slate-50 flex justify-between items-center">
          <div>
            <h3 className="text-slate-800 font-black text-sm flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-600" />
              <span>User Diagnostics: {user.pppoeUser}</span>
            </h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">
              {user.fullName} • {user.area}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-100 border-b border-gray-200 p-1 gap-1 text-[10px] font-bold uppercase tracking-wider">
          <button 
            onClick={() => setActiveTab('chart')}
            className={`flex-1 py-2 flex justify-center items-center gap-1.5 rounded transition ${activeTab === 'chart' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:bg-slate-200'}`}
          >
            <ActivityIcon className="w-3.5 h-3.5" /> Live Traffic
          </button>
          <button 
            onClick={() => setActiveTab('ping')}
            className={`flex-1 py-2 flex justify-center items-center gap-1.5 rounded transition ${activeTab === 'ping' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:bg-slate-200'}`}
          >
            <Wifi className="w-3.5 h-3.5" /> Ping Log
          </button>
          <button 
            onClick={() => setActiveTab('wire')}
            className={`flex-1 py-2 flex justify-center items-center gap-1.5 rounded transition ${activeTab === 'wire' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:bg-slate-200'}`}
          >
            <AlertTriangle className="w-3.5 h-3.5" /> Wire Detect
          </button>
          <button 
            onClick={() => setActiveTab('speed')}
            className={`flex-1 py-2 flex justify-center items-center gap-1.5 rounded transition ${activeTab === 'speed' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:bg-slate-200'}`}
          >
            <Zap className="w-3.5 h-3.5" /> Speed Test
          </button>
        </div>

        {/* Content */}
        <div className="p-4 bg-white h-64 overflow-y-auto">
          
          {/* Chart Tab */}
          {activeTab === 'chart' && (
            <div className="h-full flex flex-col">
              <h4 className="text-[11px] font-bold text-slate-600 mb-2 uppercase tracking-widest">Live Bandwidth Chart (Mbps)</h4>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis dataKey="time" hide />
                    <YAxis width={30} tick={{fontSize: 9, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '4px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Line type="monotone" dataKey="rx" stroke="#3b82f6" strokeWidth={2} dot={false} animationDuration={300} name="Download" />
                    <Line type="monotone" dataKey="tx" stroke="#22c55e" strokeWidth={2} dot={false} animationDuration={300} name="Upload" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Ping Tab */}
          {activeTab === 'ping' && (
            <div className="h-full flex flex-col gap-2">
              <div className="flex items-center gap-2 bg-slate-100 p-2 rounded shrink-0">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Alert Threshold (ms):</label>
                <input 
                  type="number" 
                  value={latencyThreshold}
                  onChange={(e) => setLatencyThreshold(Number(e.target.value))}
                  className="w-16 px-1.5 py-0.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-blue-500 bg-white text-slate-800 font-mono"
                />
              </div>
              <div className="flex-1 bg-slate-900 rounded p-2 overflow-y-auto font-mono text-[10px]">
                {pingLog.length === 0 ? (
                  <div className="text-gray-500">Initiating ping sequence to {user.pppoeUser}...</div>
                ) : (
                  pingLog.map((log, i) => (
                    <div key={i} className={log.includes('timed out') ? 'text-red-400' : 'text-green-400'}>{log}</div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Wire Tab */}
          {activeTab === 'wire' && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              {wireStatus === 'checking' && (
                <div className="animate-pulse flex flex-col items-center gap-2 text-slate-500">
                  <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-[11px] font-bold uppercase tracking-widest mt-2">Checking Optical Path...</p>
                </div>
              )}
              {wireStatus === 'ok' && (
                <div className="flex flex-col items-center gap-2 text-emerald-600">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-sm uppercase tracking-widest">Link Active</h4>
                  <p className="text-[10px] text-emerald-700 font-bold">Optical signal Rx: -18.4 dBm (Excellent)</p>
                </div>
              )}
              {wireStatus === 'cut' && (
                <div className="flex flex-col items-center gap-2 text-red-600">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-sm uppercase tracking-widest">Wire Cut Detected</h4>
                  <p className="text-[10px] text-red-700 font-bold">No optical signal detected. Distance to fault: ~450m.</p>
                </div>
              )}
            </div>
          )}

          {/* Speed Tab */}
          {activeTab === 'speed' && (
            <div className="h-full flex flex-col items-center justify-center text-center px-8">
              {speedTest.status === 'idle' && (
                <button 
                  onClick={runSpeedTest}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest px-6 py-3 rounded shadow transition"
                >
                  Start Remote Speed Test
                </button>
              )}
              {speedTest.status === 'running' && (
                <div className="animate-pulse flex flex-col items-center gap-2 text-blue-600">
                  <Zap className="w-8 h-8 animate-bounce" />
                  <p className="text-[11px] font-bold uppercase tracking-widest mt-2">Testing Bandwidth Allocation...</p>
                </div>
              )}
              {speedTest.status === 'done' && (
                <div className="w-full flex flex-col items-center gap-4">
                  <div className="flex w-full justify-between gap-4">
                    <div className="flex-1 bg-slate-50 border border-gray-200 rounded p-4 text-center">
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Download</p>
                      <p className="text-2xl font-black text-blue-600">{speedTest.dl} <span className="text-xs">Mbps</span></p>
                    </div>
                    <div className="flex-1 bg-slate-50 border border-gray-200 rounded p-4 text-center">
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Upload</p>
                      <p className="text-2xl font-black text-green-600">{speedTest.ul} <span className="text-xs">Mbps</span></p>
                    </div>
                  </div>
                  <button 
                    onClick={runSpeedTest}
                    className="text-[10px] text-blue-600 font-bold hover:underline"
                  >
                    Run Again
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
