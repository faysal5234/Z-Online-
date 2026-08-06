import React, { useState } from 'react';
import { useISP } from '../../context/ISPContext';
import { Package, Plus, Edit, Trash2, X, Check, Router } from 'lucide-react';
import { ISPPackage } from '../../types/isp';

export const PackageManagerModal: React.FC = () => {
  const { 
    isPackageManagerOpen, 
    setIsPackageManagerOpen, 
    packages, 
    addPackage, 
    updatePackage, 
    deletePackage 
  } = useISP();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [speed, setSpeed] = useState<number>(10);
  const [price, setPrice] = useState<number>(800);
  const [mikrotikProfile, setMikrotikProfile] = useState('');
  const [description, setDescription] = useState('');

  if (!isPackageManagerOpen) return null;

  const isEditMode = editingId !== null;

  const startEdit = (pkg: ISPPackage) => {
    setEditingId(pkg.id);
    setName(pkg.name);
    setSpeed(pkg.speed);
    setPrice(pkg.price);
    setMikrotikProfile(pkg.mikrotikProfile);
    setDescription(pkg.description || '');
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSpeed(10);
    setPrice(800);
    setMikrotikProfile('');
    setDescription('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mikrotikProfile) {
      alert('Please fill package name and MikroTik profile name.');
      return;
    }

    if (isEditMode && editingId) {
      updatePackage(editingId, {
        name,
        speed,
        price,
        mikrotikProfile,
        description
      });
    } else {
      addPackage({
        name,
        speed,
        price,
        mikrotikProfile,
        description
      });
    }

    resetForm();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded max-w-2xl w-full p-6 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded flex items-center justify-center font-black shadow-sm border ${isEditMode ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-slate-800 font-black text-sm uppercase tracking-wide">
                {isEditMode ? 'Edit Bandwidth Package' : 'Manage Internet Packages'}
              </h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Configure speed profiles & tariff pricing linked to MikroTik</p>
            </div>
          </div>
          <button 
            onClick={() => setIsPackageManagerOpen(false)}
            className="text-gray-400 hover:text-slate-800 p-1 rounded hover:bg-slate-50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Smart Form Header (Green = Add, Blue = Edit) */}
        <form onSubmit={handleSubmit} className={`p-4 rounded border mb-6 transition shadow-inner ${isEditMode ? 'bg-blue-50/50 border-blue-200' : 'bg-emerald-50/50 border-emerald-200'}`}>
          <div className="flex items-center justify-between mb-3">
            <span className={`text-[10px] font-black uppercase tracking-widest ${isEditMode ? 'text-blue-600' : 'text-emerald-700'}`}>
              {isEditMode ? 'Editing Package Mode' : '+ Create New Package Mode'}
            </span>
            {isEditMode && (
              <button
                type="button"
                onClick={resetForm}
                className="text-[10px] text-gray-500 hover:text-blue-600 underline font-bold uppercase tracking-wider"
              >
                Switch to Add Mode
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <div className="sm:col-span-2">
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Package Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. 10 Mbps Standard"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-bold focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Speed (Mbps) *</label>
              <input
                type="number"
                required
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Price (BDT ৳) *</label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-emerald-700 font-mono font-black focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">MikroTik PPP Profile *</label>
              <input
                type="text"
                required
                placeholder="e.g. 10M_Home_Profile"
                value={mikrotikProfile}
                onChange={(e) => setMikrotikProfile(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-blue-600 font-mono font-bold focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Description</label>
              <input
                type="text"
                placeholder="e.g. HD Streaming & Youtube"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-blue-400 shadow-sm"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className={`font-black uppercase tracking-wider text-[11px] px-5 py-2 rounded transition text-white flex items-center gap-1.5 shadow-sm border ${
                isEditMode ? 'bg-blue-600 hover:bg-blue-700 border-blue-700' : 'bg-emerald-600 hover:bg-emerald-700 border-emerald-700'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>{isEditMode ? 'Update Package' : 'Save New Package'}</span>
            </button>
          </div>
        </form>

        {/* Existing Packages List */}
        <div>
          <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Active Tariff Plans</h4>
          <div className="space-y-2 max-h-52 overflow-y-auto custom-scrollbar pr-1">
            {packages.map(pkg => (
              <div 
                key={pkg.id} 
                className="bg-slate-50 border border-gray-200 rounded p-3 flex items-center justify-between gap-3 text-xs shadow-sm hover:border-blue-300 transition"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 text-xs">{pkg.name}</span>
                    <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded text-[9px] font-mono font-black uppercase tracking-widest">
                      {pkg.speed} Mbps
                    </span>
                  </div>
                  <div className="text-[9px] text-gray-500 font-mono mt-1 uppercase tracking-widest font-bold">
                    Profile: <span className="text-blue-600">{pkg.mikrotikProfile}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono font-black text-slate-800 text-sm">
                    ৳ {pkg.price}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => startEdit(pkg)}
                      className="bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-500 p-1.5 rounded shadow-sm transition"
                      title="Edit package"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deletePackage(pkg.id)}
                      className="bg-white border border-gray-200 opacity-50 cursor-not-allowed hover:border-red-400 hover:text-red-600 text-gray-500 p-1.5 rounded shadow-sm transition"
                      title="Delete disabled for data integrity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
