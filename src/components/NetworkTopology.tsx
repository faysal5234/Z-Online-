import React, { useState, useEffect, useMemo } from 'react';
import { Network, Activity, Server, Zap } from 'lucide-react';

export const NetworkTopology: React.FC = () => {
  const [nodes, setNodes] = useState<any[]>([]);

  // Generate random public IPs
  const getRandomPublicIP = () => {
    const p1 = Math.floor(Math.random() * 223) + 1; // 1-223
    const p2 = Math.floor(Math.random() * 256);
    const p3 = Math.floor(Math.random() * 256);
    const p4 = Math.floor(Math.random() * 254) + 1;
    // Basic filter to avoid some private ranges for realism
    if (p1 === 10 || (p1 === 172 && p2 >= 16 && p2 <= 31) || p1 === 192 && p2 === 168) {
      return `8.${p2}.${p3}.${p4}`; // default to an 8.x.x.x
    }
    return `${p1}.${p2}.${p3}.${p4}`;
  };

  useEffect(() => {
    // Generate topology data on mount (so it randomizes on refresh)
    const generatedNodes = [
      { id: 'core', type: 'Core Router', ip: getRandomPublicIP(), x: 400, y: 50, status: 'Active' },
      { id: 'olt1', type: 'OLT 1', ip: getRandomPublicIP(), x: 250, y: 150, status: 'Active' },
      { id: 'olt2', type: 'OLT 2', ip: getRandomPublicIP(), x: 550, y: 150, status: 'Active' },
      // OLT 1 Splitters
      { id: 's1', type: 'Splitter 1', x: 150, y: 250, status: 'Active' },
      { id: 's2', type: 'Splitter 2', x: 350, y: 250, status: 'Active' },
      // OLT 2 Splitters
      { id: 's3', type: 'Splitter 3', x: 550, y: 250, status: 'Warning' },
      // ONUs for S1
      { id: 'onu1', type: 'ONU', ip: getRandomPublicIP(), x: 50, y: 350, status: 'Active' },
      { id: 'onu2', type: 'ONU', ip: getRandomPublicIP(), x: 150, y: 350, status: 'Offline' },
      { id: 'onu3', type: 'ONU', ip: getRandomPublicIP(), x: 250, y: 350, status: 'Active' },
      // ONUs for S2
      { id: 'onu4', type: 'ONU', ip: getRandomPublicIP(), x: 350, y: 350, status: 'Active' },
      // ONUs for S3
      { id: 'onu5', type: 'ONU', ip: getRandomPublicIP(), x: 450, y: 350, status: 'Active' },
      { id: 'onu6', type: 'ONU', ip: getRandomPublicIP(), x: 550, y: 350, status: 'Warning' },
      { id: 'onu7', type: 'ONU', ip: getRandomPublicIP(), x: 650, y: 350, status: 'Active' },
    ];
    setNodes(generatedNodes);
  }, []);

  const links = [
    { source: 'core', target: 'olt1' },
    { source: 'core', target: 'olt2' },
    { source: 'olt1', target: 's1' },
    { source: 'olt1', target: 's2' },
    { source: 'olt2', target: 's3' },
    { source: 's1', target: 'onu1' },
    { source: 's1', target: 'onu2' },
    { source: 's1', target: 'onu3' },
    { source: 's2', target: 'onu4' },
    { source: 's3', target: 'onu5' },
    { source: 's3', target: 'onu6' },
    { source: 's3', target: 'onu7' },
  ];

  const getColor = (status: string, type: string) => {
    if (status === 'Offline') return '#ef4444'; // Red
    if (status === 'Warning') return '#f59e0b'; // Amber
    if (type === 'Core Router') return '#3b82f6'; // Blue
    if (type.includes('OLT')) return '#8b5cf6'; // Purple
    if (type.includes('Splitter')) return '#10b981'; // Green
    return '#14b8a6'; // Teal for ONU
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden font-sans">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Network className="w-4 h-4 text-teal-600" />
          Network Topology Map
        </h2>
        <div className="flex gap-4 text-xs font-bold text-gray-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#3b82f6]"></span> Core</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#8b5cf6]"></span> OLT</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#10b981]"></span> Splitter</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#14b8a6]"></span> ONU</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Offline</span>
        </div>
      </div>
      
      <div className="p-4 overflow-x-auto relative">
        <div className="min-w-[800px] flex justify-center bg-slate-900 rounded-lg p-8 relative overflow-hidden group">
            {/* Satellite Map Background Simulation */}
            <div 
              className="absolute inset-0 opacity-50 mix-blend-overlay pointer-events-none transition-opacity duration-1000 group-hover:opacity-70"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'grayscale(20%) contrast(120%) brightness(0.8)'
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900/90 pointer-events-none"></div>

            <svg width="800" height="450" className="drop-shadow-lg relative z-10">
                <defs>
                    <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#475569" />
                        <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                </defs>
                
                {/* Draw Links */}
                {nodes.length > 0 && links.map((link, idx) => {
                    const sourceNode = nodes.find(n => n.id === link.source);
                    const targetNode = nodes.find(n => n.id === link.target);
                    if (!sourceNode || !targetNode) return null;
                    
                    const isError = sourceNode.status === 'Offline' || targetNode.status === 'Offline';
                    const isWarning = sourceNode.status === 'Warning' || targetNode.status === 'Warning';
                    const strokeColor = isError ? '#ef4444' : isWarning ? '#f59e0b' : 'url(#linkGrad)';
                    
                    return (
                        <line 
                            key={idx}
                            x1={sourceNode.x} 
                            y1={sourceNode.y} 
                            x2={targetNode.x} 
                            y2={targetNode.y} 
                            stroke={strokeColor} 
                            strokeWidth={isError ? 3 : 2}
                            strokeDasharray={isWarning ? "5,5" : "none"}
                            className={!isError && !isWarning ? "animate-pulse" : ""}
                        />
                    );
                })}

                {/* Draw Nodes */}
                {nodes.map(node => (
                    <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                        <circle 
                            r={node.type === 'Core Router' ? 24 : node.type.includes('OLT') ? 20 : 16} 
                            fill={getColor(node.status, node.type)} 
                            stroke="#fff"
                            strokeWidth="2"
                            className="cursor-pointer hover:opacity-80 transition-opacity"
                        />
                        <text y="-32" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold" className="uppercase tracking-widest">
                            {node.type}
                        </text>
                        {node.ip && (
                            <text y="32" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold" className="font-mono">
                                IP: {node.ip}
                            </text>
                        )}
                        {/* Internal Icon */}
                        {node.type === 'Core Router' && <text x="-7" y="5" fill="#fff" fontSize="14">🌐</text>}
                        {node.type.includes('OLT') && <text x="-7" y="5" fill="#fff" fontSize="14">⚡</text>}
                        {node.type.includes('Splitter') && <text x="-6" y="4" fill="#fff" fontSize="12">⑂</text>}
                        {node.type === 'ONU' && <text x="-5" y="4" fill="#fff" fontSize="10">💻</text>}
                    </g>
                ))}
            </svg>
        </div>
        <div className="mt-4 text-center">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Topology mapping anonymous mode enabled. Public IPs are randomized.</p>
        </div>
      </div>
    </div>
  );
};
