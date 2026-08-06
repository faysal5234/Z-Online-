import React, { useState } from 'react';
import { useISP } from '../../context/ISPContext';
import { Receipt, Search, Banknote, Check, X, ShieldCheck, Wallet, RefreshCw } from 'lucide-react';
import { ISPUser, BillCollection } from '../../types/isp';

export const BillCollectorModal: React.FC = () => {
  const { 
    isBillCollectorOpen, 
    setIsBillCollectorOpen, 
    users, 
    collectPayment, 
    collections 
  } = useISP();

  const [searchPos, setSearchPos] = useState('');
  const [selectedUser, setSelectedUser] = useState<ISPUser | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<BillCollection['paymentMethod']>('Cash');
  const [amount, setAmount] = useState<number>(0);
  const [notes, setNotes] = useState('');
  const [sendSms, setSendSms] = useState(true);

  if (!isBillCollectorOpen) return null;

  // Unpaid / Expired or All Users
  const eligibleUsers = users.filter(u => {
    const q = searchPos.toLowerCase();
    const matchesSearch = 
      !searchPos ||
      u.pppoeUser.toLowerCase().includes(q) ||
      u.fullName.toLowerCase().includes(q) ||
      u.mobile.includes(q) ||
      u.area.toLowerCase().includes(q);
    return matchesSearch;
  });

  const handleSelectUser = (u: ISPUser) => {
    setSelectedUser(u);
    setAmount(u.monthlyBill);
    setNotes(`Monthly internet bill payment for ${u.package}`);
  };

  const handleReceivePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    collectPayment(selectedUser.pppoeUser, amount, paymentMethod, notes);

    let message = `Success! Received ৳${amount} for ${selectedUser.fullName}. Internet re-enabled on MikroTik REST API.`;
    if (sendSms) {
      message += `\n\nSMS Sent to: 01935888692\nSender Name: Z Online\nMessage: Dear ${selectedUser.fullName}, we have received your payment of ৳${amount} via ${paymentMethod}. Thank you!`;
    }

    alert(message);
    setSelectedUser(null);
    setNotes('');
  };

  // Today's Collection Total
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTotal = collections
    .filter(c => c.date.startsWith(todayStr))
    .reduce((acc, c) => acc + c.amount, 0);

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded max-w-3xl w-full p-6 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-50 rounded flex items-center justify-center text-emerald-600 font-black shadow-sm border border-emerald-100">
              <Receipt className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-slate-800 font-black text-sm uppercase tracking-wide">Bill Collector POS Counter</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Receive cash/mFS payments & instantly restore MikroTik PPPoE</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded text-[11px] font-mono font-black shadow-sm">
              Today: ৳ {todayTotal.toLocaleString()}
            </div>
            <button 
              onClick={() => setIsBillCollectorOpen(false)}
              className="text-gray-400 hover:text-slate-800 p-1 rounded hover:bg-slate-50 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left Side: Client Search & Unpaid List */}
          <div>
            <label className="text-[10px] font-bold text-gray-500 block mb-1.5 uppercase tracking-wider">Find Subscriber</label>
            <div className="relative mb-3">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search username, phone, or name..."
                value={searchPos}
                onChange={(e) => setSearchPos(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar pr-1">
              {eligibleUsers.map(u => {
                const isSelected = selectedUser?.id === u.id;
                const isUnpaid = u.paymentStatus === 'Unpaid' || u.status === 'Expired';

                return (
                  <div
                    key={u.id}
                    onClick={() => handleSelectUser(u)}
                    className={`p-3 rounded border transition cursor-pointer flex items-center justify-between ${
                      isSelected 
                        ? 'bg-blue-50 border-blue-200 shadow-sm' 
                        : isUnpaid 
                          ? 'bg-white border-red-200 hover:border-red-300' 
                          : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 text-xs">{u.fullName}</span>
                        <span className="text-[10px] text-gray-400 font-mono font-bold tracking-tight">({u.pppoeUser})</span>
                      </div>
                      <div className="text-[10px] text-gray-500 mt-0.5 font-bold tracking-tight">
                        {u.package} • Mobile: {u.mobile}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`font-mono text-xs font-black block ${isUnpaid ? 'text-red-500' : 'text-slate-800'}`}>
                        ৳ {u.monthlyBill}
                      </span>
                      <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded inline-block mt-0.5 ${
                        isUnpaid ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-slate-100 text-slate-600 border border-gray-200'
                      }`}>
                        {u.paymentStatus}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Payment Form */}
          <div className="bg-slate-50 border border-gray-200 rounded p-5 flex flex-col justify-between shadow-inner">
            {selectedUser ? (
              <form onSubmit={handleReceivePayment} className="space-y-4">
                <div className="border-b border-gray-200 pb-3">
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block">Receiving Payment For</span>
                  <h4 className="text-sm font-black text-slate-800 mt-0.5">{selectedUser.fullName}</h4>
                  <p className="text-xs text-blue-600 font-mono font-bold">User: {selectedUser.pppoeUser} ({selectedUser.package})</p>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Select Payment Method</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Cash', 'bKash', 'Nagad', 'Rocket', 'Bank'] as const).map(m => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setPaymentMethod(m)}
                        className={`py-2 rounded text-[11px] font-bold transition border uppercase tracking-wider ${
                          paymentMethod === m 
                            ? 'bg-blue-600 text-white border-blue-700 shadow-sm' 
                            : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Amount (BDT ৳)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm text-slate-800 font-mono font-black focus:outline-none focus:border-blue-400 shadow-sm"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Transaction Ref / Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. bKash TrxID: 9M7K3L21P"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-blue-400 shadow-sm"
                  />
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <input 
                    type="checkbox" 
                    id="sendSms" 
                    checked={sendSms} 
                    onChange={(e) => setSendSms(e.target.checked)} 
                    className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  />
                  <label htmlFor="sendSms" className="text-[10px] font-bold text-gray-600 uppercase tracking-widest cursor-pointer">
                    Send SMS Receipt (Z Online to 01935888692)
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider text-[11px] py-3 rounded transition flex items-center justify-center gap-2 shadow-sm border border-emerald-700"
                >
                  <ShieldCheck className="w-4 h-4 stroke-[3]" />
                  <span>Receive Payment & Re-Enable Secret</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 text-gray-400 text-xs font-bold uppercase tracking-widest">
                <Wallet className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p>Select a subscriber to log a payment</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
