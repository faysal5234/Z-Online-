import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { ISPUser } from '../../types/isp';
import { useISP } from '../../context/ISPContext';

interface EditUserModalProps {
  user: ISPUser | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({ user, isOpen, onClose }) => {
  const { updateUser, packages } = useISP();
  
  const [mobile, setMobile] = useState('');
  const [pkg, setPkg] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (user) {
      setMobile(user.mobile || '');
      setPkg(user.package || '');
      setAddress(user.address || '');
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(user.id, {
      mobile,
      package: pkg,
      address,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden font-sans border border-slate-200">
        
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex justify-between items-center">
          <div>
            <h3 className="font-black text-slate-800 text-sm uppercase tracking-wide">Edit User Profile</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{user.fullName} ({user.pppoeUser})</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5">
          <form onSubmit={handleSave} className="space-y-4">
            
            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Contact Number</label>
              <input 
                type="text" 
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Subscription Plan</label>
              <select 
                value={pkg}
                onChange={(e) => setPkg(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                required
              >
                {packages.map(p => (
                  <option key={p.id} value={p.name}>{p.name} ({p.speed} Mbps)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Installation Address</label>
              <textarea 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                rows={3}
                required
              ></textarea>
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-[11px] uppercase tracking-widest py-2.5 rounded transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
