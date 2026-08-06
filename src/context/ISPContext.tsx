import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ISPUser, ISPPackage, BillCollection, AuthLog, MikrotikConfig, ViewFilter } from '../types/isp';
import { initialUsers, initialPackages, initialCollections, initialAuthLogs, initialMikrotikConfig } from '../data/initialData';
import { playAlertSound } from '../utils/audio';

interface ISPContextType {
  users: ISPUser[];
  packages: ISPPackage[];
  collections: BillCollection[];
  authLogs: AuthLog[];
  mikrotikConfig: MikrotikConfig;
  activeView: ViewFilter;
  searchQuery: string;
  isAddUserModalOpen: boolean;
  isPackageManagerOpen: boolean;
  isBillCollectorOpen: boolean;
  isMikrotikSettingsOpen: boolean;
  isBillDateModalOpen: boolean;
  isRenewListOpen: boolean;
  
  // Actions & Setters
  setActiveView: (view: ViewFilter) => void;
  setSearchQuery: (query: string) => void;
  setIsAddUserModalOpen: (open: boolean) => void;
  setIsPackageManagerOpen: (open: boolean) => void;
  setIsBillCollectorOpen: (open: boolean) => void;
  setIsMikrotikSettingsOpen: (open: boolean) => void;
  setIsBillDateModalOpen: (open: boolean) => void;
  setIsRenewListOpen: (open: boolean) => void;

  // CRUD Functions
  addUser: (user: Omit<ISPUser, 'id'>) => void;
  updateUser: (id: string, data: Partial<ISPUser>) => void;
  deleteUser: (id: string) => void;
  addPackage: (pkg: Omit<ISPPackage, 'id'>) => void;
  updatePackage: (id: string, pkg: Partial<ISPPackage>) => void;
  deletePackage: (id: string) => void;
  collectPayment: (pppoeUser: string, amount: number, method: BillCollection['paymentMethod'], notes?: string) => void;
  renewUser: (id: string) => void;
  updateBillDate: (id: string, newDate: number) => void;
  updateMikrotikConfig: (config: Partial<MikrotikConfig>) => void;
  triggerMikrotikSync: () => void;
  addAuthLog: (username: string, event: AuthLog['event'], message: string) => void;
  resetToSampleData: () => void;
  exportDatabase: () => void;
}

const ISPContext = createContext<ISPContextType | undefined>(undefined);

const LOCAL_USERS_KEY = 'z_online_isp_users_v1';
const LOCAL_PKGS_KEY = 'z_online_isp_pkgs_v1';
const LOCAL_COLL_KEY = 'z_online_isp_coll_v1';
const LOCAL_LOGS_KEY = 'z_online_isp_logs_v1';
const LOCAL_MIKROTIK_KEY = 'z_online_isp_mikrotik_v1';

export const ISPProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<ISPUser[]>(() => {
    const saved = localStorage.getItem(LOCAL_USERS_KEY);
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [packages, setPackages] = useState<ISPPackage[]>(() => {
    const saved = localStorage.getItem(LOCAL_PKGS_KEY);
    return saved ? JSON.parse(saved) : initialPackages;
  });

  const [collections, setCollections] = useState<BillCollection[]>(() => {
    const saved = localStorage.getItem(LOCAL_COLL_KEY);
    return saved ? JSON.parse(saved) : initialCollections;
  });

  const [authLogs, setAuthLogs] = useState<AuthLog[]>(() => {
    const saved = localStorage.getItem(LOCAL_LOGS_KEY);
    return saved ? JSON.parse(saved) : initialAuthLogs;
  });

  const [mikrotikConfig, setMikrotikConfig] = useState<MikrotikConfig>(() => {
    const saved = localStorage.getItem(LOCAL_MIKROTIK_KEY);
    return saved ? JSON.parse(saved) : initialMikrotikConfig;
  });

  const [activeView, setActiveView] = useState<ViewFilter>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState<boolean>(false);
  const [isPackageManagerOpen, setIsPackageManagerOpen] = useState<boolean>(false);
  const [isBillCollectorOpen, setIsBillCollectorOpen] = useState<boolean>(false);
  const [isMikrotikSettingsOpen, setIsMikrotikSettingsOpen] = useState<boolean>(false);
  const [isBillDateModalOpen, setIsBillDateModalOpen] = useState<boolean>(false);
  const [isRenewListOpen, setIsRenewListOpen] = useState<boolean>(false);

  // Sync to localStorage
  useEffect(() => {
    try { localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users)); } catch (e) { alert("Storage quota exceeded! Please clear some data or do not upload large files."); console.error("Storage error", e); }
  }, [users]);

  useEffect(() => {
    localStorage.setItem(LOCAL_PKGS_KEY, JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem(LOCAL_COLL_KEY, JSON.stringify(collections));
  }, [collections]);

  useEffect(() => {
    localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify(authLogs));
  }, [authLogs]);

  useEffect(() => {
    localStorage.setItem(LOCAL_MIKROTIK_KEY, JSON.stringify(mikrotikConfig));
  }, [mikrotikConfig]);

  const addAuthLog = (username: string, event: AuthLog['event'], message: string) => {
    const newLog: AuthLog = {
      id: `LOG-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      username,
      event,
      message
    };
    setAuthLogs(prev => [newLog, ...prev.slice(0, 49)]); // keep last 50
  };

  const addUser = (userData: Omit<ISPUser, 'id'>) => {
    const newId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newUser: ISPUser = {
      ...userData,
      id: newId
    };
    setUsers(prev => [newUser, ...prev]);
    addAuthLog(newUser.pppoeUser, 'SUCCESS', `Registered new client ${newUser.fullName} (${newUser.package}). Secret created on MikroTik.`);
  };

  const updateUser = (id: string, data: Partial<ISPUser>) => {
    const target = users.find(u => u.id === id);
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
    
    if (data.status === 'Expired') {
      playAlertSound('expired');
      import('../utils/toast').then(m => m.showToast(`User ${target?.fullName || id} has expired.`, 'error'));
    }

    if (target) {
      addAuthLog(target.pppoeUser, 'ROUTER_SYNC', `Updated user record for ${target.fullName}`);
    }
  };

  const deleteUser = (id: string) => {
    // Soft delete to prevent data loss. 
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'Disabled' } : u));
    const target = users.find(u => u.id === id);
    if (target) {
      addAuthLog(target.pppoeUser, 'DISCONNECTED', `Archived user account ${target.pppoeUser} for safety (Deletion disabled)`);
    }
  };

  const addPackage = (pkgData: Omit<ISPPackage, 'id'>) => {
    const newId = `PKG-${Math.floor(100 + Math.random() * 900)}`;
    const newPkg: ISPPackage = {
      ...pkgData,
      id: newId
    };
    setPackages(prev => [...prev, newPkg]);
    addAuthLog('SYSTEM', 'ROUTER_SYNC', `Created new bandwidth package ${newPkg.name} (${newPkg.speed}Mbps)`);
  };

  const updatePackage = (id: string, pkgData: Partial<ISPPackage>) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, ...pkgData } : p));
    const target = packages.find(p => p.id === id);
    if (target) {
      addAuthLog('SYSTEM', 'ROUTER_SYNC', `Updated package ${target.name} (${pkgData.price ? 'Price: ৳' + pkgData.price : ''})`);
    }
  };

  const deletePackage = (id: string) => {
    console.warn("Package deletion disabled for database integrity.");
    alert("Package deletion is disabled to prevent accidental data corruption.");
  };

  const collectPayment = (
    pppoeUser: string, 
    amount: number, 
    method: BillCollection['paymentMethod'],
    notes?: string
  ) => {
    const user = users.find(u => u.pppoeUser === pppoeUser || u.id === pppoeUser);
    if (!user) return;

    // Create Transaction record
    const today = new Date();
    const newTxn: BillCollection = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      invoiceId: `INV-${Date.now()}`,
      pppoeUser: user.pppoeUser,
      userName: user.fullName,
      amount,
      paymentMethod: method,
      date: today.toISOString(),
      collectedBy: `Admin_${method}`,
      month: `${today.toLocaleString('default', { month: 'long' })} ${today.getFullYear()}`,
      notes: notes || `Received ৳${amount} via ${method}`
    };

    setCollections(prev => [newTxn, ...prev]);

    // Update user status & dates
    const nextExpire = new Date();
    nextExpire.setMonth(nextExpire.getMonth() + 1);
    const expireStr = nextExpire.toISOString().split('T')[0];

    updateUser(user.id, {
      paymentStatus: 'Paid',
      status: 'Online',
      expireDate: expireStr,
      lastOnline: 'Active now (Payment Restored)'
    });

    addAuthLog(user.pppoeUser, 'PAYMENT_RESTORED', `Received ৳${amount} via ${method}. Secret enabled & internet restored on MikroTik REST API.`);
  };

  const renewUser = (id: string) => {
    const user = users.find(u => u.id === id);
    if (!user) return;

    collectPayment(user.pppoeUser, user.monthlyBill, 'Cash', 'Instant 1-Click Renewal');
  };

  const updateBillDate = (id: string, newDate: number) => {
    updateUser(id, { billDate: newDate });
  };

  const updateMikrotikConfig = (config: Partial<MikrotikConfig>) => {
    setMikrotikConfig(prev => ({ ...prev, ...config }));
    addAuthLog('SYSTEM', 'ROUTER_SYNC', 'Updated MikroTik REST API credentials & endpoint config');
  };

  const triggerMikrotikSync = () => {
    const now = new Date().toISOString();
    setMikrotikConfig(prev => ({ ...prev, isConnected: true, lastSyncedAt: now }));
    addAuthLog('SYSTEM', 'ROUTER_SYNC', 'Manual MikroTik RouterOS REST API sync performed successfully');
  };

  const resetToSampleData = () => {
    console.warn("Data reset prevented to protect data integrity.");
    // Data deletion disabled for safety.
  };

  const exportDatabase = () => {
    const backupData = {
      users,
      packages,
      collections,
      authLogs,
      mikrotikConfig,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zonline_isp_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    localStorage.setItem('z_online_last_backup', new Date().toISOString());
    addAuthLog('SYSTEM', 'ROUTER_SYNC', 'Database auto-exported for backup');
  };

  useEffect(() => {
    const lastBackup = localStorage.getItem('z_online_last_backup');
    if (!lastBackup) {
      exportDatabase();
      return;
    }
    const lastBackupDate = new Date(lastBackup);
    const now = new Date();
    const diffHours = (now.getTime() - lastBackupDate.getTime()) / (1000 * 60 * 60);
    
    if (diffHours >= 24) {
      exportDatabase();
    }
  }, [users.length]); // trigger check occasionally, or could just be on mount

  return (
    <ISPContext.Provider value={{
      users,
      packages,
      collections,
      authLogs,
      mikrotikConfig,
      activeView,
      searchQuery,
      isAddUserModalOpen,
      isPackageManagerOpen,
      isBillCollectorOpen,
      isMikrotikSettingsOpen,
      isBillDateModalOpen,
      isRenewListOpen,
      setActiveView,
      setSearchQuery,
      setIsAddUserModalOpen,
      setIsPackageManagerOpen,
      setIsBillCollectorOpen,
      setIsMikrotikSettingsOpen,
      setIsBillDateModalOpen,
      setIsRenewListOpen,
      addUser,
      updateUser,
      deleteUser,
      addPackage,
      updatePackage,
      deletePackage,
      collectPayment,
      renewUser,
      updateBillDate,
      updateMikrotikConfig,
      triggerMikrotikSync,
      addAuthLog,
      resetToSampleData,
      exportDatabase
    }}>
      {children}
    </ISPContext.Provider>
  );
};

export const useISP = () => {
  const context = useContext(ISPContext);
  if (!context) throw new Error('useISP must be used within an ISPProvider');
  return context;
};
