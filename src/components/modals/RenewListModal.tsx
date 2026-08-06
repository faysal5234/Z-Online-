import React from 'react';
import { useISP } from '../../context/ISPContext';
import { RefreshCw, X, CheckCircle, ShieldCheck } from 'lucide-react';

export const RenewListModal: React.FC = () => {
  const { isRenewListOpen, setIsRenewListOpen, users, renewUser } = useISP();

  if (!isRenewListOpen) return null;

  // Due / Expired / Unpaid clients
  const renewEligible = users.filter(u => u.status === 'Expired' || u.paymentStatus === 'Unpaid' || u.status === 'Disabled');

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white border border-gray-200 rounded max-w-xl w-full p-6 shadow-2xl">
        <div className="flex justify-between items-center border-b border-gray-200 pb-3 mb-4">
          <h3 className="text-slate-800 font-black text-sm uppercase tracking-wider flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-emerald-600" />
            <span>Renew List & Instant Re-Enable</span>
          </h3>
          <button onClick={() => setIsRenewListOpen(false)} className="text-gray-400 hover:text-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar pr-1 mb-4">
          {renewEligible.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-xs font-bold">
              <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              All subscribers are currently active with zero overdue accounts!
            </div>
          ) : (
            renewEligible.map(u => (
              <div 
                key={u.id}
                className="bg-slate-50 border border-gray-200 rounded p-3 flex items-center justify-between text-xs shadow-sm"
              >
                <div>
                  <div className="font-black text-slate-800">{u.fullName}</div>
                  <div className="text-[10px] text-blue-600 font-mono font-bold uppercase tracking-widest">{u.pppoeUser} • {u.package}</div>
                  <div className="text-[10px] text-gray-500 font-bold">Due: ৳{u.monthlyBill} (Exp: {u.expireDate})</div>
                </div>

                <button
                  onClick={() => renewUser(u.id)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider text-[11px] px-4 py-2 rounded transition flex items-center gap-1.5 shadow-sm border border-emerald-700"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>1-Click Renew</span>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={() => setIsRenewListOpen(false)}
            className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 text-[11px] font-bold uppercase tracking-wider px-6 py-2 rounded shadow-sm transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
