import React, { useState } from 'react';
import { MessageSquare, Mail, Send, Settings, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export const SmsEmailGateway: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sms' | 'email' | 'settings'>('sms');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden font-sans h-full flex flex-col">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-indigo-600" />
          Automated SMS & Email Gateway
        </h2>
        <div className="flex bg-slate-200 p-0.5 rounded-lg">
            <button 
                onClick={() => setActiveTab('sms')}
                className={`px-3 py-1 text-[11px] font-bold rounded-md uppercase tracking-wider transition ${activeTab === 'sms' ? 'bg-white shadow text-indigo-700' : 'text-slate-500 hover:text-slate-800'}`}
            >
                SMS Campaigns
            </button>
            <button 
                onClick={() => setActiveTab('email')}
                className={`px-3 py-1 text-[11px] font-bold rounded-md uppercase tracking-wider transition ${activeTab === 'email' ? 'bg-white shadow text-indigo-700' : 'text-slate-500 hover:text-slate-800'}`}
            >
                Email Alerts
            </button>
            <button 
                onClick={() => setActiveTab('settings')}
                className={`px-3 py-1 text-[11px] font-bold rounded-md uppercase tracking-wider transition ${activeTab === 'settings' ? 'bg-white shadow text-indigo-700' : 'text-slate-500 hover:text-slate-800'}`}
            >
                Gateway Setup
            </button>
        </div>
      </div>

      <div className="p-4 flex-1 overflow-auto custom-scrollbar">
        {activeTab === 'sms' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
                        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-3">Compose Broadcast SMS</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Target Audience</label>
                                <select className="w-full text-xs border border-slate-300 rounded p-2 bg-white">
                                    <option>All Active Users</option>
                                    <option>Unpaid Users Only</option>
                                    <option>Expired Users</option>
                                    <option>Specific Area...</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Message Template</label>
                                <select className="w-full text-xs border border-slate-300 rounded p-2 bg-white">
                                    <option>Custom Message</option>
                                    <option>Payment Reminder (Due Today)</option>
                                    <option>Maintenance Alert (Downtime)</option>
                                    <option>Welcome Message</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Message Body</label>
                                <textarea rows={4} className="w-full text-xs border border-slate-300 rounded p-2 bg-white" placeholder="Dear [Name], your internet bill of BDT [Amount] is due on [Date]..."></textarea>
                                <p className="text-[9px] text-gray-400 mt-1">Available tags: [Name], [Amount], [Date], [UserId]</p>
                            </div>
                            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] uppercase tracking-widest py-2 rounded transition flex items-center justify-center gap-2">
                                <Send className="w-3.5 h-3.5" />
                                Send Broadcast Now
                            </button>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Recent Broadcast Logs</h3>
                    <div className="space-y-2">
                        <div className="bg-white border border-slate-200 p-3 rounded shadow-sm flex items-start gap-3">
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-800">Payment Reminder (Due Today)</h4>
                                <p className="text-[10px] text-slate-500 mt-0.5">Target: Unpaid Users • Sent: 145 msgs</p>
                                <p className="text-[9px] text-slate-400 mt-1 font-mono">Today, 09:00 AM</p>
                            </div>
                        </div>
                        <div className="bg-white border border-slate-200 p-3 rounded shadow-sm flex items-start gap-3">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded">
                                <AlertTriangle className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-800">Maintenance Downtime Alert</h4>
                                <p className="text-[10px] text-slate-500 mt-0.5">Target: Uttara Sector 10 • Sent: 32 msgs</p>
                                <p className="text-[9px] text-slate-400 mt-1 font-mono">Yesterday, 11:30 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-lg">
                    <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-slate-500" />
                        SMS API Configuration
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">SMS Provider</label>
                            <select className="w-full text-xs border border-slate-300 rounded p-2 bg-white">
                                <option>BulksmsBD</option>
                                <option>SSL Wireless</option>
                                <option>BDBulkSms</option>
                                <option>Custom API</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">API Endpoint URL</label>
                            <input type="text" className="w-full text-xs border border-slate-300 rounded p-2 bg-white" placeholder="https://api.bulksmsbd.com/api/smsapi" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">API Key / Token</label>
                                <input type="password" className="w-full text-xs border border-slate-300 rounded p-2 bg-white" placeholder="••••••••••••••••" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Sender ID</label>
                                <input type="text" className="w-full text-xs border border-slate-300 rounded p-2 bg-white" placeholder="Z Online" />
                            </div>
                        </div>
                        <button className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-[11px] uppercase tracking-widest py-2 px-4 rounded transition">
                            Save SMS Configuration
                        </button>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'email' && (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
                <Mail className="w-12 h-12 text-slate-300 mb-3" />
                <h3 className="text-sm font-bold text-slate-700">Email Gateway Configured</h3>
                <p className="text-xs mt-1 max-w-sm mx-auto">SMTP configuration is currently managed via environment variables to ensure secure sending of automated receipts.</p>
            </div>
        )}
      </div>
    </div>
  );
};
