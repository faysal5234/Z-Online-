import React, { useState } from 'react';
import { useISP } from '../context/ISPContext';
import { ISPUser, UserStatus } from '../types/isp';
import { UserDiagnosticModal } from './modals/UserDiagnosticModal';
import { EditUserModal } from './modals/EditUserModal';
import { 
  Users, 
  Eye, 
  EyeOff, 
  Edit, 
  Trash2, 
  Receipt, 
  FileText, 
  Phone, 
  MapPin, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  RotateCcw,
  Plus,
  Activity,
  Link as LinkIcon,
  Download
} from 'lucide-react';

interface UserTableProps {
  statusFilter?: string;
}

export const UserTable: React.FC<UserTableProps> = ({ statusFilter }) => {
  const { 
    users, 
    activeView, 
    searchQuery, 
    setSearchQuery,
    deleteUser, 
    collectPayment, 
    setIsAddUserModalOpen,
    setIsBillCollectorOpen,
    updateUser
  } = useISP();

  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [selectedDocUser, setSelectedDocUser] = useState<ISPUser | null>(null);
  const [diagnosticUser, setDiagnosticUser] = useState<ISPUser | null>(null);
  const [editingUser, setEditingUser] = useState<ISPUser | null>(null);

  const togglePasswordVisibility = (id: string) => {
    setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Determine effective filter
  const currentFilter = statusFilter || activeView;

  // Filter users based on view and global search query
  const filteredUsers = users.filter(user => {
    // Search query match
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      !searchQuery ||
      user.pppoeUser.toLowerCase().includes(q) ||
      user.fullName.toLowerCase().includes(q) ||
      (user.fullNameBn && user.fullNameBn.includes(q)) ||
      user.mobile.includes(q) ||
      user.area.toLowerCase().includes(q) ||
      user.package.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    // View filter match
    if (currentFilter === 'All' || currentFilter === 'dashboard') return true;
    if (currentFilter === 'Online') return user.status === 'Online';
    if (currentFilter === 'Offline') return user.status === 'Offline';
    if (currentFilter === 'Disabled') return user.status === 'Disabled';
    if (currentFilter === 'Expired') return user.status === 'Expired';
    if (currentFilter === 'New') {
      const join = new Date(user.joinDate);
      const diff = (Date.now() - join.getTime()) / (1000 * 3600 * 24);
      return diff <= 7;
    }
    if (currentFilter === 'Upcoming') {
      return user.paymentStatus === 'Unpaid' || user.status === 'Online';
    }
    if (currentFilter === 'Recovery') {
      return user.status === 'Disabled' || user.status === 'Expired';
    }

    return true;
  });

  const getStatusBadge = (status: UserStatus, paymentStatus: 'Paid' | 'Unpaid' | 'Partial') => {
    if (status === 'Online') {
      return (
        <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Online
        </span>
      );
    }
    if (status === 'Expired' || paymentStatus === 'Unpaid') {
      return (
        <span className="bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
          Expired
        </span>
      );
    }
    if (status === 'Disabled') {
      return (
        <span className="bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1">
          Disabled
        </span>
      );
    }
    return (
      <span className="bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1">
        {status}
      </span>
    );
  };

  const exportToCSV = () => {
    const headers = [
      'ID',
      'PPPoE User',
      'PPPoE Pass',
      'Full Name',
      'Mobile',
      'Area',
      'Package',
      'Monthly Bill',
      'Payment Status',
      'Status',
      'Bill Date',
      'Expire Date',
      'Join Date'
    ];

    const csvContent = [
      headers.join(','),
      ...users.map(u => [
        u.id,
        u.pppoeUser,
        u.pppoePass,
        `"${u.fullName}"`,
        u.mobile,
        `"${u.area}"`,
        `"${u.package}"`,
        u.monthlyBill,
        u.paymentStatus,
        u.status,
        u.billDate,
        u.expireDate,
        u.joinDate
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `usertable_backup_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden mb-4 font-sans">
      
      {/* Table Header Controls */}
      <div className="py-2 px-3 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50">
        <div>
          <h3 className="text-slate-800 font-black text-[13px] flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" />
            <span>Subscriber Directory</span>
            <span className="bg-indigo-100 text-indigo-700 text-[9px] px-1.5 py-0.5 rounded font-black tracking-widest ml-1 uppercase">
              {filteredUsers.length} Users
            </span>
          </h3>
          <p className="text-[9px] text-gray-500 mt-0.5 uppercase tracking-wider">
            Filtered by <span className="text-blue-600 font-bold">{currentFilter}</span>
          </p>
    </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={exportToCSV}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white text-[9px] font-black uppercase tracking-wider px-3 py-1.5 rounded transition shadow-sm border border-green-700 flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 stroke-[3]" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsAddUserModalOpen(true)}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-[9px] font-black uppercase tracking-wider px-3 py-1.5 rounded transition shadow-sm border border-blue-700 flex items-center justify-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add User</span>
          </button>
    </div>
    </div>

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[11px] text-slate-600">
          <thead className="bg-slate-100 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-200 text-[10px]">
            <tr>
              <th className="py-2 px-3 pl-4">#</th>
              <th className="py-2 px-3">PPPoE User / Pass</th>
              <th className="py-2 px-3">Client Name & Area</th>
              <th className="py-2 px-3">Package</th>
              <th className="py-2 px-3">Monthly Bill</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Billing Date</th>
              <th className="py-2 px-3 text-right pr-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-sans">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-slate-500">
                  <p className="text-[11px] font-semibold">No subscribers found.</p>
                  <button
                    onClick={() => setIsAddUserModalOpen(true)}
                    className="mt-2 text-[10px] text-blue-600 underline hover:text-blue-500 font-bold"
                  >
                    + Add a new client
                  </button>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user, index) => {
                const showPass = visiblePasswords[user.id];

                return (
                  <tr key={user.id} className="hover:bg-slate-50 transition group">
                    
                    <td className="py-1.5 px-3 pl-4 font-black text-slate-400">{index + 1}</td>
                    {/* PPPoE User / Pass */}
                    <td className="py-1.5 px-3">
                      <div className="font-black text-slate-800 text-[11px] tracking-tight">
                        {user.pppoeUser}
    </div>
                      <div className="flex items-center gap-1.5 text-gray-400 font-mono mt-0.5 text-[9px]">
                        <span>{showPass ? user.pppoePass : '••••••••'}</span>
                        <button
                          onClick={() => togglePasswordVisibility(user.id)}
                          className="text-gray-400 hover:text-blue-500 transition"
                          title="Toggle password visibility"
                        >
                          {showPass ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </button>
    </div>
                    </td>

                    {/* Client Name & Area */}
                    <td className="py-1.5 px-3">
                      <div className="font-bold text-slate-800 text-[11px] flex items-center gap-1.5">
                        <span className="truncate max-w-[120px]">{user.fullName}</span>
                        {user.fullNameBn && (
                          <span className="text-[9px] text-gray-400 font-serif truncate max-w-[80px]">({user.fullNameBn})</span>
                        )}
    </div>
                      <div className="flex items-center gap-1.5 text-[9px] text-gray-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Phone className="w-2.5 h-2.5 text-gray-400" />
                          {user.mobile}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 truncate max-w-[100px] text-slate-600 font-semibold">
                          <MapPin className="w-2.5 h-2.5 text-gray-400" />
                          {user.area}
                        </span>
    </div>
                    </td>

                    {/* Package */}
                    <td className="py-1.5 px-3">
                      <span className="bg-slate-100 text-blue-700 font-black px-1.5 py-0.5 rounded border border-blue-200/50 uppercase tracking-widest text-[8px] inline-block">
                        {user.package}
                      </span>
                    </td>

                    {/* Monthly Bill & Payment Status */}
                    <td className="py-1.5 px-3 font-mono">
                      <div className="font-black text-slate-800 text-[11px]">
                        ৳ {user.monthlyBill.toLocaleString()}
    </div>
                      <div>
                        {user.paymentStatus === 'Paid' ? (
                          <span className="text-[8px] text-green-600 font-bold uppercase tracking-widest flex items-center gap-0.5 mt-0.5">
                            <CheckCircle className="w-2.5 h-2.5" /> Paid
                          </span>
                        ) : (
                          <span className="text-[8px] text-red-500 font-bold uppercase tracking-widest flex items-center gap-0.5 mt-0.5">
                            <AlertCircle className="w-2.5 h-2.5" /> Unpaid
                          </span>
                        )}
    </div>
                    </td>

                    {/* Status */}
                    <td className="py-1.5 px-3">
                      {getStatusBadge(user.status, user.paymentStatus)}
                    </td>

                    {/* Billing Date & Expiry */}
                    <td className="py-1.5 px-3 font-mono text-[9px]">
                      <div className="text-slate-600 font-bold">
                        {user.billDate}th
    </div>
                      <div className="text-gray-400">
                        Exp: {user.expireDate}
    </div>
                    </td>

                    {/* Actions */}
                    <td className="py-1.5 px-3 text-right pr-4">
                      <div className="flex items-center justify-end gap-1">
                        
                        {/* Quick Payment Button */}
                        {user.paymentStatus === 'Unpaid' && (
                          <button
                            onClick={() => {
                              const confirmMsg = `Receive ৳${user.monthlyBill} for ${user.fullName}?`;
                              if(window.confirm(confirmMsg)) {
                                collectPayment(user.pppoeUser, user.monthlyBill, 'Cash');
                                alert(`Success! Received ৳${user.monthlyBill} for ${user.fullName}. Internet re-enabled.\n\nSMS Sent to: 01935888692\nSender Name: Z Online\nMessage: Dear ${user.fullName}, we have received your payment of ৳${user.monthlyBill} via Cash. Thank you!`);
                              }
                            }}
                            title="Instant Cash Payment Receive"
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[8px] px-1.5 py-1 rounded uppercase tracking-wider transition flex items-center gap-1 shadow-sm border border-emerald-700"
                          >
                            <Receipt className="w-2.5 h-2.5 text-white" />
                            <span>Collect</span>
                          </button>
                        )}

                        {/* Diagnostic Button */}
                        <button
                          onClick={() => setDiagnosticUser(user)}
                          title="Run Diagnostics (Ping, Speed, Wire Cut)"
                          className="bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-[8px] px-1.5 py-1 rounded uppercase tracking-wider transition flex items-center gap-1 shadow-sm border border-purple-200"
                        >
                          <Activity className="w-2.5 h-2.5" />
                          <span>Diagnose</span>
                        </button>

                        {/* OLT Bind Button */}
                        <button
                          onClick={() => alert(`Successfully bound ${user.pppoeUser} to OLT MAC/Port.`)}
                          title="Bind to OLT (MAC / Port)"
                          className="bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-[8px] px-1.5 py-1 rounded uppercase tracking-wider transition flex items-center gap-1 shadow-sm border border-orange-200"
                        >
                          <LinkIcon className="w-2.5 h-2.5" />
                          <span>OLT Bind</span>
                        </button>

                        {/* Document File Preview */}
                        {user.docFileName && (
                          <button
                            onClick={() => setSelectedDocUser(user)}
                            title="View Attached NID / Document"
                            className="bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-500 p-1 rounded shadow-sm transition"
                          >
                            <FileText className="w-3 h-3" />
                          </button>
                        )}

                        {/* Edit User */}
                        <button
                          onClick={() => setEditingUser(user)}
                          title="Edit User Info"
                          className="bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-500 p-1 rounded shadow-sm transition"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        {/* Delete User */}
                        <button
                          onClick={() => {
                            if (confirm(`For data security, users cannot be permanently deleted. Archive user ${user.pppoeUser} instead?`)) {
                              deleteUser(user.id);
                            }
                          }}
                          title="Archive User (Safe Delete)"
                          className="bg-white border border-gray-200 hover:border-red-400 hover:text-red-600 text-gray-500 p-1 rounded shadow-sm transition"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>

    </div>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
    </div>

      {/* Document View Preview Modal */}
      {selectedDocUser && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded max-w-md w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-3">
              <h4 className="text-slate-800 font-black text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Document: {selectedDocUser.fullName}</span>
              </h4>
              <button
                onClick={() => setSelectedDocUser(null)}
                className="text-gray-400 hover:text-slate-800 font-bold text-xs uppercase tracking-wider"
              >
                ✕ Close
              </button>
    </div>

            <div className="p-4 bg-slate-50 rounded border border-gray-200 text-center">
              <p className="text-xs text-slate-700 font-bold mb-2">{selectedDocUser.docFileName}</p>
              {selectedDocUser.docFileUrl ? (
                <img 
                  src={selectedDocUser.docFileUrl} 
                  alt="NID Attachment" 
                  className="max-h-64 mx-auto rounded border border-gray-200 object-contain shadow-sm"
                />
              ) : (
                <div className="p-8 text-gray-500 text-xs font-bold uppercase tracking-widest">Attachment preview initialized</div>
              )}
    </div>
    </div>
    </div>
      )}

      {/* Diagnostic Modal */}
      {editingUser && <EditUserModal user={editingUser} isOpen={!!editingUser} onClose={() => setEditingUser(null)} />}
      {diagnosticUser && (
        <UserDiagnosticModal user={diagnosticUser} onClose={() => setDiagnosticUser(null)} />
      )}

    </div>
  );
};
