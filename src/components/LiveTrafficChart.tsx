import React, { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from 'recharts';
import { Activity, Gauge, Zap, Flame, RefreshCw } from 'lucide-react';

interface TrafficPoint {
  time: string;
  rx: number; // Download Mbps
  tx: number; // Upload Mbps
}

export const LiveTrafficChart: React.FC = () => {
  const [trafficData, setTrafficData] = useState<TrafficPoint[]>(() => {
    const points: TrafficPoint[] = [];
    const now = Date.now();
    for (let i = 20; i >= 0; i--) {
      const t = new Date(now - i * 2000);
      points.push({
        time: t.toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' }),
        rx: Math.floor(Math.random() * 250) + 120,
        tx: Math.floor(Math.random() * 60) + 25
      });
    }
    return points;
  });

  const [loadMode, setLoadMode] = useState<'normal' | 'peak' | 'heavy'>('normal');

  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => {
        let baseRx = 180;
        let baseTx = 40;
        if (loadMode === 'peak') {
          baseRx = 380;
          baseTx = 90;
        } else if (loadMode === 'heavy') {
          baseRx = 680;
          baseTx = 180;
        }

        const newRx = Number((Math.random() * baseRx + baseRx * 0.5).toFixed(1));
        const newTx = Number((Math.random() * baseTx + baseTx * 0.4).toFixed(1));
        const t = new Date();
        const timeStr = t.toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' });

        const updated = [...prev.slice(1), { time: timeStr, rx: newRx, tx: newTx }];
        return updated;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [loadMode]);

  const currentPoint = trafficData[trafficData.length - 1] || { rx: 0, tx: 0 };

  return (
    <div className="bg-white rounded border border-gray-200 p-3 shadow-sm relative overflow-hidden font-sans">
      
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3 pb-2 border-b border-gray-100">
        <div>
          <h3 className="text-slate-800 font-bold text-[13px] tracking-wide uppercase flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-blue-500" />
            <span>Live Network Traffic Monitor</span>
          </h3>
          <p className="text-[9px] text-gray-500 mt-0.5 uppercase tracking-wider">MikroTik RouterOS Winbox Monitor</p>
        </div>

        {/* Live RX/TX Meter + Load Toggles */}
        <div className="flex items-center gap-2 flex-wrap">
          
          <div className="flex items-center gap-2 text-[11px] font-black bg-slate-50 px-2 py-1 rounded border border-gray-200 shadow-inner">
            <span className="text-blue-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              RX: <span className="text-slate-800">{currentPoint.rx} Mbps</span>
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-green-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              TX: <span className="text-slate-800">{currentPoint.tx} Mbps</span>
            </span>
          </div>

          {/* Speed Preset Simulation */}
          <div className="flex items-center bg-slate-100 p-1 rounded border border-slate-200">
            <button
              onClick={() => setLoadMode('normal')}
              className={`px-2 py-0.5 text-[8px] font-bold rounded uppercase tracking-wider transition ${loadMode === 'normal' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:text-slate-800'}`}
            >
              Normal
            </button>
            <button
              onClick={() => setLoadMode('peak')}
              className={`px-2 py-0.5 text-[8px] font-bold rounded uppercase tracking-wider transition ${loadMode === 'peak' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:text-slate-800'}`}
            >
              Peak
            </button>
            <button
              onClick={() => setLoadMode('heavy')}
              className={`px-2 py-0.5 text-[8px] font-bold rounded uppercase tracking-wider transition ${loadMode === 'heavy' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:text-slate-800'}`}
            >
              10G Load
            </button>
          </div>

        </div>
      </div>

      {/* Traffic Graph Canvas */}
      <div className="h-48 w-full bg-slate-50 border border-dashed border-gray-300 rounded relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="rxGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="txGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10, fill: '#64748b' }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 10, fill: '#64748b' }} unit=" M" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.25rem', color: '#1e293b', fontSize: '12px', fontWeight: 'bold' }}
              formatter={(value: any, name: any) => [`${value} Mbps`, name === 'rx' ? 'RX Download' : 'TX Upload']}
            />
            <Area 
              type="monotone" 
              dataKey="rx" 
              name="rx" 
              stroke="#3b82f6" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#rxGradient)" 
              isAnimationActive={false}
            />
            <Area 
              type="monotone" 
              dataKey="tx" 
              name="tx" 
              stroke="#10b981" 
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1} 
              fill="url(#txGradient)" 
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex justify-between items-center text-[9px] text-gray-400 font-bold uppercase tracking-widest">
        <span>Interface: ether1-WAN (Fiber Gateway)</span>
        <span>Polling Frequency: 1.5s</span>
      </div>

    </div>
  );
};
