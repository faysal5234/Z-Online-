import React, { useState } from 'react';
import { useISP } from '../../context/ISPContext';
import { Calendar, Check, X, Users } from 'lucide-react';

export const BillDateChangeModal: React.FC = () => {
  const { isBillDateModalOpen, setIsBillDateModalOpen, users, updateBillDate } = useISP();
  const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.id || '');
  const [newDate, setNewDate] = useState<number>(5);

  if (!isBillDateModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId) return;
    updateBillDate(selectedUserId, newDate);
    alert('Billing cycle date updated successfully.');
    setIsBillDateModalOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white border border-gray-200 rounded max-w-md w-full p-6 shadow-2xl">
        <div className="flex justify-between items-center border-b border-gray-200 pb-3 mb-4">
          <h3 className="text-slate-800 font-black text-sm uppercase tracking-wider flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>BillDate Change Manager</span>
          </h3>
          <button onClick={() => setIsBillDateModalOpen(false)} className="text-gray-400 hover:text-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Select Subscriber</label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-400 shadow-sm"
            >
              {users.map(u => (
                <option key={u.id} value={u.id}>
                  {u.fullName} ({u.pppoeUser}) - Current: {u.billDate}th
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">New Billing Date (1st - 31st)</label>
            <input
              type="number"
              min={1}
              max={31}
              required
              value={newDate}
              onChange={(e) => setNewDate(Number(e.target.value))}
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs text-slate-800 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={() => setIsBillDateModalOpen(false)}
              className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded shadow-sm transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider text-[11px] px-6 py-2 rounded transition flex items-center gap-1.5 shadow-sm border border-blue-700"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Update Date</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
