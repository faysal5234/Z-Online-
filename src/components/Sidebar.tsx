import React, { useState } from 'react';
import { useISP } from '../context/ISPContext';
import { 
  Users, 
  UserPlus, 
  List, 
  Sparkles, 
  CircleDot, 
  Ban, 
  Hourglass, 
  Calendar, 
  RefreshCw, 
  RotateCcw, 
  Fingerprint, 
  Package, 
  Receipt, 
  Router, 
  Activity, 
  ChevronDown, 
  ChevronRight,
  ChevronLeft,
  Database,
  Search,
  LogOut,
  Key,
  Banknote
} from 'lucide-react';
import { ViewFilter } from '../types/isp';

interface SidebarProps {
  onLogout?: () => void;
  onChangePassword?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onLogout, onChangePassword }) => {
  const { 
    users, 
    activeView, 
    setActiveView, 
    setIsAddUserModalOpen,
    setIsPackageManagerOpen,
    setIsBillCollectorOpen,
    setIsMikrotikSettingsOpen,
    setIsBillDateModalOpen,
    setIsRenewListOpen,
    exportDatabase
  } = useISP();

  const [isUsersDropdownOpen, setIsUsersDropdownOpen] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [logoUrl, setLogoUrl] = useState('https://drive.google.com/uc?export=view&id=1b0H7Bbl5imKQiAGsB1CYtg33qvkXWBxJ');

  const handleChangeLogo = () => {
    const newUrl = window.prompt("Enter new Logo Image URL:");
    if (newUrl) {
      setLogoUrl(newUrl);
    }
  };

  // Compute live badge counts from state
  const totalCount = users.length;
  const onlineCount = users.filter(u => u.status === 'Online').length;
  const offlineCount = users.filter(u => u.status === 'Offline').length;
  const disabledCount = users.filter(u => u.status === 'Disabled').length;
  const expiredCount = users.filter(u => u.status === 'Expired').length;
  
  // New users (joined in last 7 days or status New/Online recently)
  const now = new Date();
  const newCount = users.filter(u => {
    const diffDays = (now.getTime() - new Date(u.joinDate).getTime()) / (1000 * 3600 * 24);
    return diffDays <= 7;
  }).length;

  // Upcoming users (due date within next 5 days and unpaid/active)
  const upcomingCount = users.filter(u => u.status === 'Online' || u.status === 'Active' || u.paymentStatus === 'Unpaid').length;

  const handleSubItemClick = (view: ViewFilter) => {
    setActiveView(view);
  };

  return (
    <aside className={`bg-[#0b4d48] flex flex-col border-r border-[#083b37] shadow-2xl shrink-0 h-screen sticky top-0 transition-all duration-300 font-sans relative ${isCollapsed ? 'w-20' : 'w-72'}`}>
      
      {/* The Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3.5 top-8 bg-yellow-400 text-teal-900 p-1.5 rounded-full shadow-lg z-50 hover:bg-yellow-300 transition-transform hover:scale-110"
      >
        {isCollapsed ? <ChevronRight size={14} className="font-bold" /> : <ChevronLeft size={14} className="font-bold" />}
      </button>

      {/* BRANDING */}
      <div className={`py-4 px-4 bg-[#083b37] border-b border-teal-900 flex flex-col items-center gap-2 ${isCollapsed ? 'px-2' : ''}`}>
        <div className="relative group cursor-pointer" onClick={handleChangeLogo} title="Click to change logo">
          <div className={`${isCollapsed ? 'w-10 h-10' : 'w-16 h-16'} rounded-full border-[3px] border-cyan-400 bg-white p-0.5 flex items-center justify-center shadow-md transition-all duration-300 overflow-hidden`}>
            <img src={logoUrl} alt="Logo" className="w-full h-full object-cover rounded-full" />
            <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center rounded-full">
              <span className="text-[8px] text-white font-bold uppercase">Change</span>
            </div>
          </div>
        </div>
        {!isCollapsed && (
          <div className="text-center overflow-hidden flex flex-col items-center">
            <h1 className="text-white font-black text-lg tracking-widest leading-none whitespace-nowrap">Z ONLINE</h1>
            
            <button onClick={handleChangeLogo} className="mt-2 text-[8px] bg-teal-800 hover:bg-teal-700 text-teal-100 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
              Change Logo
            </button>
          </div>
        )}
      </div>

      {/* SCROLLABLE MENU */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-1 py-2 space-y-0.5 custom-scrollbar">
        
        {/* Dashboard Home */}
        <div className="px-1 mb-1">
          <button
            onClick={() => setActiveView('dashboard')}
            title="Dashboard Overview"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-2' : 'gap-2 px-3 py-1.5'} rounded-none text-[11px] font-bold transition ${
              activeView === 'dashboard' 
                ? 'bg-[#12615a] text-yellow-400 border-l-2 border-yellow-400' 
                : 'text-slate-200 hover:bg-[#12615a] border-l-2 border-transparent'
            }`}
          >
            <Activity className="w-4 h-4 shrink-0 text-yellow-400" />
            {!isCollapsed && <span className="uppercase tracking-wide whitespace-nowrap">Dashboard Overview</span>}
          </button>
        </div>

        {/* MAIN ACCORDION: USERS (Expanded Left-to-Right layout) */}
        <div className="mt-1">
          <button
            title="Users Management"
            onClick={() => {
              if (isCollapsed) {
                setIsCollapsed(false);
                setIsUsersDropdownOpen(true);
              } else {
                setIsUsersDropdownOpen(!isUsersDropdownOpen);
              }
            }}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'justify-between px-4 py-2'} text-yellow-400 bg-[#12615a] border-y border-teal-800 transition-all font-bold text-[11px] uppercase tracking-wide shadow-inner`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-yellow-400 opacity-80 shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">Users Management</span>}
            </div>
            {!isCollapsed && <ChevronDown className={`w-3 h-3 transition-transform duration-300 shrink-0 ${isUsersDropdownOpen ? 'rotate-180' : ''}`} />}
          </button>

          {/* Sub-menu items */}
          {isUsersDropdownOpen && !isCollapsed && (
            <div className="flex flex-col text-[10px] font-medium py-1">
              
              {/* Add User */}
              <button
                onClick={() => setIsAddUserModalOpen(true)}
                className="flex items-center py-1 px-4 text-yellow-400 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left"
              >
                <span className="mr-2 text-[8px] text-yellow-400/50 group-hover:translate-x-1 transition-transform">→</span>
                <span className="whitespace-nowrap">Client add</span>
              </button>

              {/* All Users */}
              <button
                onClick={() => handleSubItemClick('All')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'All' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">All Users</span>
                <span className="ml-auto bg-indigo-600 px-1.5 py-0 rounded-full text-[9px]">
                  {totalCount}
                </span>
              </button>

              {/* New Users */}
              <button
                onClick={() => handleSubItemClick('New')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'New' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">New User's</span>
                <span className="ml-auto bg-blue-500 px-1.5 py-0 rounded-full text-[9px]">
                  {newCount}
                </span>
              </button>

              {/* Online Users */}
              <button
                onClick={() => handleSubItemClick('Online')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'Online' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">Online user's</span>
                <span className="ml-auto bg-green-500 px-1.5 py-0 rounded-full text-[9px]">
                  {onlineCount}
                </span>
              </button>

              {/* Offline Users */}
              <button
                onClick={() => handleSubItemClick('Offline')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'Offline' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">Offline User's</span>
                <span className="ml-auto bg-slate-500 px-1.5 py-0 rounded-full text-[9px]">
                  {offlineCount}
                </span>
              </button>

              {/* Disabled Users */}
              <button
                onClick={() => handleSubItemClick('Disabled')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'Disabled' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">Disable User's</span>
                <span className="ml-auto bg-amber-600 px-1.5 py-0 rounded-full text-[9px]">
                  {disabledCount}
                </span>
              </button>

              {/* Expired Users */}
              <button
                onClick={() => handleSubItemClick('Expired')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'Expired' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">Expired User's</span>
                <span className="ml-auto bg-red-600 px-1.5 py-0 rounded-full text-[9px]">
                  {expiredCount}
                </span>
              </button>

              {/* Upcoming Users */}
              <button
                onClick={() => handleSubItemClick('Upcoming')}
                className={`flex items-center py-1 px-4 hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left ${
                  activeView === 'Upcoming' ? 'text-yellow-300 font-bold' : 'text-white'
                }`}
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="flex-1 whitespace-nowrap">Upcoming User's</span>
                <span className="ml-auto bg-pink-500 px-1.5 py-0 rounded-full text-[9px]">
                  {upcomingCount}
                </span>
              </button>

              {/* User Recovery */}
              <button
                onClick={() => handleSubItemClick('Recovery')}
                className="flex items-center py-1 px-4 text-white hover:bg-[#12615a] border-b border-teal-800/20 transition group text-left"
              >
                <span className="mr-2 text-[8px] text-white/30 group-hover:translate-x-1 transition-transform">→</span>
                <span className="whitespace-nowrap">User Recovery</span>
              </button>
            </div>
          )}
        </div>

        {/* FINANCE SECTION */}
        <div className="mt-2">
          {!isCollapsed && (
            <div className="px-4 py-1 text-[9px] text-teal-400 font-black uppercase opacity-60 tracking-[2px]">
              Finance & Billing
            </div>
          )}

          {!isCollapsed && (
            <div className="px-4 py-2">
              <button
                onClick={() => setIsBillCollectorOpen(true)}
                className="w-full flex items-center justify-center py-1.5 px-4 text-slate-900 bg-yellow-500 hover:bg-yellow-400 font-black transition-colors uppercase tracking-tighter shadow-sm rounded"
              >
                <Banknote className="w-4 h-4 mr-1.5" />
                POS Collector
              </button>
            </div>
          )}

          <button
            onClick={() => handleSubItemClick('BillingLogs')}
            title="Billing Logs"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'BillingLogs' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Receipt className={`w-4 h-4 shrink-0 ${activeView === 'BillingLogs' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap flex items-center gap-2"><Receipt className="w-3.5 h-3.5" /> Billing Logs</span>}
          </button>

          <button
            onClick={() => handleSubItemClick('SmsEmailGateway')}
            title="SMS & Email Gateway"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left mt-2 border-t border-teal-800/50 pt-2 ${
              activeView === 'SmsEmailGateway' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Activity className={`w-4 h-4 shrink-0 ${activeView === 'SmsEmailGateway' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">SMS / Email Gateway</span>}
          </button>
        </div>

        {/* OPERATIONS SECTION */}
        <div className="mt-2">
          {!isCollapsed && (
            <div className="px-4 py-1 text-[9px] text-teal-400 font-black uppercase opacity-60 tracking-[2px]">
              Network Ops
            </div>
          )}

          <button
            onClick={() => setIsPackageManagerOpen(true)}
            title="Packages Manager"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} text-white/80 hover:bg-[#12615a] text-[11px] transition text-left`}
          >
            {isCollapsed ? <Package className="w-4 h-4 shrink-0 text-white/80" /> : <span className="whitespace-nowrap">Packages Manager</span>}
          </button>

          <button
            onClick={() => handleSubItemClick('AuthLogs')}
            title="Auth Logs"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'AuthLogs' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Fingerprint className={`w-4 h-4 shrink-0 ${activeView === 'AuthLogs' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">Auth Logs</span>}
          </button>
          
          <button
            onClick={() => handleSubItemClick('OLTManagement')}
            title="OLT Management"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'OLTManagement' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Database className={`w-4 h-4 shrink-0 ${activeView === 'OLTManagement' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">OLT Management</span>}
          </button>

          <button
            onClick={() => handleSubItemClick('InternetAccess')}
            title="Internet Access"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'InternetAccess' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Router className={`w-4 h-4 shrink-0 ${activeView === 'InternetAccess' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">Internet Access</span>}
          </button>

          <button
            onClick={() => handleSubItemClick('NetworkTopology')}
            title="Network Topology"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'NetworkTopology' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Activity className={`w-4 h-4 shrink-0 ${activeView === 'NetworkTopology' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">Network Topology</span>}
          </button>

          <button
            onClick={() => handleSubItemClick('UsageAnalytics')}
            title="Usage Analytics"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'UsageAnalytics' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Activity className={`w-4 h-4 shrink-0 ${activeView === 'UsageAnalytics' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">Usage Analytics</span>}
          </button>

          <button
            onClick={() => handleSubItemClick('InventoryManagement')}
            title="Inventory Management"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} hover:bg-[#12615a] text-[11px] transition text-left ${
              activeView === 'InventoryManagement' ? 'text-yellow-300 font-bold' : 'text-white/80'
            }`}
          >
            {isCollapsed ? <Package className={`w-4 h-4 shrink-0 ${activeView === 'InventoryManagement' ? 'text-yellow-300' : 'text-white/80'}`} /> : <span className="whitespace-nowrap">Inventory Tracker</span>}
          </button>

          <button
            onClick={() => setIsMikrotikSettingsOpen(true)}
            title="MikroTik Sync"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} text-white/80 hover:bg-[#12615a] text-[11px] transition text-left`}
          >
            {isCollapsed ? <Router className="w-4 h-4 shrink-0 text-white/80" /> : <span className="whitespace-nowrap">MikroTik Sync</span>}
          </button>

          <button
            onClick={() => exportDatabase()}
            title="Download DB Backup"
            className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} text-emerald-300 hover:bg-[#12615a] text-[11px] transition text-left`}
          >
            {isCollapsed ? <Database className="w-4 h-4 shrink-0" /> : <><Database className="w-4 h-4 shrink-0 mr-2" /><span className="whitespace-nowrap font-bold">Download Backup</span></>}
          </button>

          {onChangePassword && (
            <button
              onClick={onChangePassword}
              title="Change Password"
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} text-blue-300 hover:bg-[#12615a] text-[11px] transition text-left mt-2 border-t border-teal-800/50 pt-2`}
            >
              {isCollapsed ? <Key className="w-4 h-4 shrink-0" /> : <><Key className="w-4 h-4 shrink-0 mr-2" /><span className="whitespace-nowrap font-bold">Change Password</span></>}
            </button>
          )}
          
          {onLogout && (
            <button
              onClick={onLogout}
              title="Logout"
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-3' : 'px-4 py-1.5'} text-red-400 hover:bg-red-900/40 text-[11px] transition text-left mt-1`}
            >
              {isCollapsed ? <LogOut className="w-4 h-4 shrink-0" /> : <><LogOut className="w-4 h-4 shrink-0 mr-2" /><span className="whitespace-nowrap font-bold">Sign Out</span></>}
            </button>
          )}
        </div>

      </nav>

      {/* SIGNATURE */}
      {isCollapsed ? (
        <div className="p-2 bg-black/20 border-t border-teal-900 flex justify-center">
          <span className="text-[9px] text-teal-500 font-black">MF</span>
        </div>
      ) : (
        <div className="p-3 bg-black/20 border-t border-teal-900">
          <p className="text-[8px] text-teal-500 font-bold uppercase tracking-widest text-center mb-0.5">Build by</p>
          <p className="text-[10px] text-white font-black tracking-tight text-center whitespace-nowrap">Md Golam Rabbi Faysal</p>
        </div>
      )}
    </aside>
  );
};
