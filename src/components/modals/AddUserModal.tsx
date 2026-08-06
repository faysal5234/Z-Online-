import React, { useState } from 'react';
import { useISP } from '../../context/ISPContext';
import { UserPlus, Key, Wallet, UserCheck, Upload, X, Check } from 'lucide-react';

export const AddUserModal: React.FC = () => {
  const { isAddUserModalOpen, setIsAddUserModalOpen, packages, addUser } = useISP();

  const [pppoeUser, setPppoeUser] = useState('');
  const [pppoePass, setPppoePass] = useState('123456');
  const [contactPerson, setContactPerson] = useState('');
  const [mobile, setMobile] = useState('017');
  const [comments, setComments] = useState('');

  // Billing
  const [selectedPkgName, setSelectedPkgName] = useState(packages[1]?.name || '10 Mbps Standard');
  const [billDate, setBillDate] = useState<number>(5);
  const [netPrice, setNetPrice] = useState<number>(800);
  const [monthlyBill, setMonthlyBill] = useState<number>(800);
  const [fixedBill, setFixedBill] = useState<number>(800);
  const [billCount, setBillCount] = useState<number>(1);
  const [thisMonthBill, setThisMonthBill] = useState<number>(800);

  // Personal
  const [fullName, setFullName] = useState('');
  const [fullNameBn, setFullNameBn] = useState('');
  const [area, setArea] = useState('Mirpur');
  const [nid, setNid] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  
  // File Attachment
  const [docFileUrl, setDocFileUrl] = useState<string>('');
  const [docFileName, setDocFileName] = useState<string>('');

  if (!isAddUserModalOpen) return null;

  const handlePackageChange = (pkgName: string) => {
    setSelectedPkgName(pkgName);
    const pkg = packages.find(p => p.name === pkgName);
    if (pkg) {
      setNetPrice(pkg.price);
      setMonthlyBill(pkg.price);
      setFixedBill(pkg.price);
      setThisMonthBill(pkg.price);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocFileName(file.name);
      
      if (!file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => setDocFileUrl(reader.result as string);
        reader.readAsDataURL(file);
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = 800;
          
          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
            setDocFileUrl(dataUrl);
          }
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pppoeUser || !mobile || !fullName) {
      alert('Please fill in required fields: PPPoE Username, Mobile Number, and Full Name.');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const expDate = new Date();
    expDate.setMonth(expDate.getMonth() + 1);

    addUser({
      pppoeUser,
      pppoePass,
      contactPerson: contactPerson || fullName,
      mobile,
      comments,
      package: selectedPkgName,
      billDate,
      netPrice,
      monthlyBill,
      fixedBill,
      billCount,
      thisMonthBill,
      paymentStatus: 'Paid',
      fullName,
      fullNameBn,
      area,
      nid,
      email,
      address: address || `${area}, Dhaka`,
      docFileUrl,
      docFileName,
      joinDate: todayStr,
      expireDate: expDate.toISOString().split('T')[0],
      status: 'Online',
      lastOnline: 'Active now',
      ipAddress: `103.145.22.${Math.floor(Math.random() * 150) + 20}`,
      macAddress: `00:1A:2B:${Math.floor(10 + Math.random() * 80)}:${Math.floor(10 + Math.random() * 80)}:${Math.floor(10 + Math.random() * 80)}`
    });

    setIsAddUserModalOpen(false);
    setPppoeUser("");
    setPppoePass("123456");
    setContactPerson("");
    setMobile("017");
    setComments("");
    setFullName("");
    setFullNameBn("");
    setArea("Mirpur");
    setNid("");
    setEmail("");
    setAddress("");
    setDocFileUrl("");
    setDocFileName("");
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded max-w-3xl w-full p-6 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-50 rounded flex items-center justify-center text-blue-600 font-black shadow-sm border border-blue-100">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-slate-800 font-black text-sm uppercase tracking-wide">Add New Subscriber</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Creates RADIUS PPPoE account & provisions MikroTik secret</p>
            </div>
          </div>
          <button 
            onClick={() => setIsAddUserModalOpen(false)}
            className="text-gray-400 hover:text-slate-800 p-1 rounded hover:bg-slate-50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 1: LOGIN DETAILS */}
          <div className="bg-slate-50 border border-gray-200 p-4 rounded shadow-inner">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-600" />
              1. PPPoE Login Details
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">PPPoE Username *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. mirpur_user"
                  value={pppoeUser}
                  onChange={(e) => setPppoeUser(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">PPPoE Password *</label>
                <input
                  type="text"
                  required
                  value={pppoePass}
                  onChange={(e) => setPppoePass(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Mobile Number *</label>
                <input
                  type="text"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Contact Person</label>
                <input
                  type="text"
                  placeholder="Name"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Comments / Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Fiber ONU installed on 2nd floor"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: BILLING DETAILS */}
          <div className="bg-slate-50 border border-gray-200 p-4 rounded shadow-inner">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-emerald-600" />
              2. Package & Billing Setup
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Package *</label>
                <select
                  value={selectedPkgName}
                  onChange={(e) => handlePackageChange(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                >
                  {packages.map(p => (
                    <option key={p.id} value={p.name}>
                      {p.name} - ৳{p.price} ({p.speed} Mbps)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Billing Date (1-31) *</label>
                <input
                  type="number"
                  min={1}
                  max={31}
                  value={billDate}
                  onChange={(e) => setBillDate(Number(e.target.value))}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Monthly Bill (৳)</label>
                <input
                  type="number"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-emerald-700 font-mono font-black focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: PERSONAL DETAILS & DOCUMENTS */}
          <div className="bg-slate-50 border border-gray-200 p-4 rounded shadow-inner">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-3 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-purple-600" />
              3. Subscriber Personal Info & NID Attachment
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Full Name (English) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Md. Akash Hossain"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Full Name (বাংলা Unicode)</label>
                <input
                  type="text"
                  placeholder="e.g. মোঃ আকাশ হোসেন"
                  value={fullNameBn}
                  onChange={(e) => setFullNameBn(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-serif font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Area / Sub-Zone *</label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">NID Number</label>
                <input
                  type="text"
                  placeholder="National ID"
                  value={nid}
                  onChange={(e) => setNid(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-3 py-1.5 text-xs text-slate-800 font-mono font-bold focus:border-blue-400 focus:outline-none shadow-sm"
                />
              </div>

              {/* File Attachment Upload */}
              <div className="sm:col-span-2 mt-2">
                <label className="text-[10px] font-bold text-gray-500 block mb-1 uppercase tracking-wider">Attach NID / Photo / Form</label>
                <div className="border-2 border-dashed border-gray-300 hover:border-blue-400 bg-white rounded p-4 text-center cursor-pointer relative shadow-sm transition">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <Upload className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs text-slate-600 font-bold">
                    {docFileName ? `Attached: ${docFileName}` : 'Drag & drop or click to upload NID scan'}
                  </p>
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-1">Supports JPG, PNG, PDF up to 5MB</p>
                </div>
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAddUserModalOpen(false)}
              className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded shadow-sm transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider text-[11px] px-6 py-2 rounded transition flex items-center gap-2 shadow-sm border border-blue-700"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Save & Provision User</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
