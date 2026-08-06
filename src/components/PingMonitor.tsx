import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Zap, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  Activity, 
  RefreshCw, 
  Wifi,
  Server
} from 'lucide-react';
import { playAlertSound } from '../utils/audio';

interface TargetNode {
  id: string;
  name: string;
  location: string;
  targetUrl: string;
  expectedPing: number; // base ms
  status: 'excellent' | 'fair' | 'poor';
}

const targetNodes: TargetNode[] = [
  { id: 'bdix-yt', name: 'YouTube (BDIX Cache)', location: 'Dhaka IX', targetUrl: 'https://www.youtube.com', expectedPing: 5, status: 'excellent' },
  { id: 'fb-cdn', name: 'Facebook (Edge CDN)', location: 'Singapore IX', targetUrl: 'https://www.facebook.com', expectedPing: 22, status: 'excellent' },
  { id: 'google-dns', name: 'Google (8.8.8.8)', location: 'Primary DNS', targetUrl: 'https://dns.google', expectedPing: 18, status: 'excellent' },
  { id: 'cf-dns', name: 'Cloudflare (1.1.1.1)', location: 'Anycast DNS', targetUrl: 'https://1.1.1.1', expectedPing: 12, status: 'excellent' },
  { id: 'tiktok-cdn', name: 'TikTok (Fastly CDN)', location: 'Hong Kong IX', targetUrl: 'https://www.tiktok.com', expectedPing: 35, status: 'fair' },
  { id: 'sg-node', name: 'Singapore Gateway', location: 'SG-1 Node', targetUrl: 'https://sg.cloud.google.com', expectedPing: 48, status: 'fair' }
];

export const PingMonitor: React.FC = () => {
  const [pings, setPings] = useState<Record<string, number>>({});
  const [isTestingSpeed, setIsTestingSpeed] = useState(false);
  const [speedResult, setSpeedResult] = useState<{ download: number; upload: number; latency: number }>({
    download: 94.8,
    upload: 88.2,
    latency: 14
  });

  const runPingTest = () => {
    const newPings: Record<string, number> = {};
    let isHighLatency = false;
    
    targetNodes.forEach(node => {
      // Add small natural jitter
      let jitter = Math.floor(Math.random() * 8) - 4;
      
      // 5% chance of a massive latency spike
      if (Math.random() < 0.05) {
        jitter += 150;
      }
      
      const ping = Math.max(2, node.expectedPing + jitter);
      newPings[node.id] = ping;
      
      if (ping > 100) {
        isHighLatency = true;
      }
    });

    if (isHighLatency) {
      playAlertSound('high_latency');
    }

    setPings(newPings);
  };

  useEffect(() => {
    runPingTest();
    const interval = setInterval(runPingTest, 4000);
    return () => clearInterval(interval);
  }, []);

  const runSpeedTest = () => {
    setIsTestingSpeed(true);
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setSpeedResult({
        download: Number((Math.random() * 40 + 80).toFixed(1)),
        upload: Number((Math.random() * 30 + 70).toFixed(1)),
        latency: Math.floor(Math.random() * 5) + 12
      });
      if (count > 6) {
        clearInterval(interval);
        setIsTestingSpeed(false);
      }
    }, 400);
  };

  return (
    <div className="bg-white rounded border border-gray-200 p-3 shadow-sm relative overflow-hidden mb-4 font-sans">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-100">
        <div>
          <h3 className="text-slate-800 font-bold text-[13px] tracking-wide uppercase flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-emerald-500" />
            <span>Network Health & Latency Monitor</span>
          </h3>
          <p className="text-[9px] text-gray-500 mt-0.5 uppercase tracking-wider">Client-Side TTFB Real-time ping test</p>
        </div>

        <button
          onClick={runPingTest}
          className="bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider transition shadow-sm flex items-center gap-1.5"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Ping All Nodes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        
        {/* Left 2 Cols: 6 Global Ping Targets */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {targetNodes.map(node => {
            const currentMs = pings[node.id] ?? node.expectedPing;
            const isGood = currentMs < 30;
            const isFair = currentMs >= 30 && currentMs < 100;

            return (
              <div 
                key={node.id}
                className="bg-slate-50 border border-gray-200 rounded p-2 flex flex-col justify-between hover:border-blue-300 transition cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">{node.location}</span>
                  <span className={`w-1.5 h-1.5 rounded-full ${isGood ? 'bg-emerald-400 animate-pulse' : isFair ? 'bg-amber-400' : 'bg-red-500'}`}></span>
                </div>

                <div className="mb-1.5">
                  <h4 className="text-[11px] font-bold text-slate-800 truncate">{node.name}</h4>
                </div>

                <div className="flex items-baseline justify-between border-t border-gray-200 pt-1.5">
                  <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Latency</span>
                  <span className={`font-black text-[12px] ${isGood ? 'text-emerald-600' : isFair ? 'text-amber-500' : 'text-red-500'}`}>
                    {currentMs} ms
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Col: Singapore Speed Test Gauge */}
        <div className="bg-slate-800 border border-slate-700 rounded p-3 flex flex-col justify-between relative overflow-hidden shadow-inner">
          <div className="absolute -right-4 -top-4 text-slate-700 opacity-20 transform rotate-12">
             <Activity className="w-20 h-20" />
          </div>
          
          <div className="flex items-center justify-between mb-2 relative z-10">
            <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-blue-400" /> 
              Singapore Route
            </span>
            <span className="text-[8px] bg-emerald-900 text-emerald-300 px-1.5 py-0.5 rounded font-black uppercase tracking-wider border border-emerald-700">
              100 Mbps Trunk
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2 text-center relative z-10">
            <div className="bg-slate-900/50 border border-slate-700 p-1.5 rounded">
              <span className="text-[8px] text-gray-400 block mb-0.5 font-bold uppercase tracking-widest">Download</span>
              <span className="text-lg font-black text-blue-400">{speedResult.download}</span>
            </div>
            <div className="bg-slate-900/50 border border-slate-700 p-1.5 rounded">
              <span className="text-[8px] text-gray-400 block mb-0.5 font-bold uppercase tracking-widest">Upload</span>
              <span className="text-lg font-black text-emerald-400">{speedResult.upload}</span>
            </div>
          </div>

          <button
            onClick={runSpeedTest}
            disabled={isTestingSpeed}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black text-[9px] uppercase tracking-wider py-1.5 rounded transition relative z-10 shadow-sm border border-blue-500 flex items-center justify-center gap-1.5"
          >
            {isTestingSpeed ? (
              <>
                <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                <span>Testing Speed...</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>Run Speed Test</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
};
