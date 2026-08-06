import React, { useState, useEffect } from 'react';
import { ISPProvider, useISP } from './context/ISPContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { LiveTrafficChart } from './components/LiveTrafficChart';
import { PingMonitor } from './components/PingMonitor';
import { AuthLogsPanel } from './components/AuthLogsPanel';
import { UserTable } from './components/UserTable';
import { Login } from './components/Login';
import { OLTManagement } from './components/OLTManagement';
import { InternetAccess } from './components/InternetAccess';
import { NetworkTopology } from './components/NetworkTopology';
import { BillingLogPanel } from './components/BillingLogPanel';

import { SmsEmailGateway } from './components/SmsEmailGateway';
import { UsageAnalytics } from './components/UsageAnalytics';
import { InventoryManagement } from './components/InventoryManagement';

// Modals
import { AddUserModal } from './components/modals/AddUserModal';
import { PackageManagerModal } from './components/modals/PackageManagerModal';
import { MikrotikSettingsModal } from './components/modals/MikrotikSettingsModal';
import { ChangePasswordModal } from './components/modals/ChangePasswordModal';
import { BillCollectorModal } from './components/modals/BillCollectorModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopLoader } from './components/TopLoader';
import { ToastContainer } from './components/ToastContainer';

const DashboardContent: React.FC = () => {
  const { activeView } = useISP();
  
  const [displayView, setDisplayView] = useState(activeView);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (activeView !== displayView) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayView(activeView);
        setIsTransitioning(false);
      }, 120); // Creates a quick fast-loading transition
      return () => clearTimeout(timer);
    }
  }, [activeView, displayView]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50 font-sans relative">
      <TopLoader activeKey={activeView} />
      
      <div className={`transition-opacity duration-150 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
      
      {displayView === 'dashboard' && (
        <>
          {/* 4-Column Color Coded Stats */}
          <StatsCards />

          {/* Real-time Network Traffic Monitor & Ping Latency Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <LiveTrafficChart />
            </div>
            <div>
              <AuthLogsPanel />
            </div>
          </div>

          {/* Network Health & Global Ping Test */}
          <PingMonitor />

          {/* Active Subscriber Directory */}
          <UserTable />
        </>
      )}

      {displayView === 'AuthLogs' && (
        <div className="space-y-4">
          <AuthLogsPanel />
        </div>
      )}
      
      {displayView === 'OLTManagement' && (
        <div className="space-y-4">
          <OLTManagement />
        </div>
      )}

      {displayView === 'InternetAccess' && (
        <div className="space-y-4">
          <InternetAccess />
        </div>
      )}

      {displayView === 'NetworkTopology' && (
        <div className="space-y-4">
          <NetworkTopology />
        </div>
      )}

      {displayView === 'BillingLogs' && (
        <div className="space-y-4 h-full">
          <BillingLogPanel />
        </div>
      )}
      {displayView === 'SmsEmailGateway' && (
        <div className="space-y-4 h-[calc(100vh-100px)]">
          <SmsEmailGateway />
        </div>
      )}
      {displayView === 'UsageAnalytics' && (
        <div className="space-y-4 h-[calc(100vh-100px)]">
          <UsageAnalytics />
        </div>
      )}
      {displayView === 'InventoryManagement' && (
        <div className="space-y-4 h-[calc(100vh-100px)]">
          <InventoryManagement />
        </div>
      )}

      {displayView !== 'dashboard' && displayView !== 'AuthLogs' && displayView !== 'OLTManagement' && displayView !== 'InternetAccess' && displayView !== 'NetworkTopology' && displayView !== 'BillingLogs' && displayView !== 'SmsEmailGateway' && displayView !== 'UsageAnalytics' && displayView !== 'InventoryManagement' && (
        <div className="space-y-4">
          <UserTable statusFilter={displayView} />
        </div>
      )}

      </div>
    </div>
  );
};

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState<boolean>(false);

  // Check localStorage for auth state on load
  useEffect(() => {
    const authState = localStorage.getItem('zOnlineAuth');
    if (authState === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('zOnlineAuth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('zOnlineAuth');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <ErrorBoundary>
      <ToastContainer />
      <ISPProvider>
      <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden font-sans select-none">
        
        {/* Dark Teal & Gold Sidebar */}
        <Sidebar onLogout={handleLogout} onChangePassword={() => setIsChangePasswordOpen(true)} />

        {/* Right Main Body */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          <Header />
          <DashboardContent />
        </div>

        {/* Floating / Layered Modals */}
        <AddUserModal />
        <PackageManagerModal />
        <MikrotikSettingsModal />
        <BillCollectorModal />
        <ChangePasswordModal 
          isOpen={isChangePasswordOpen}
          onClose={() => setIsChangePasswordOpen(false)}
        />

      </div>
    </ISPProvider>
    </ErrorBoundary>
  );
}

export default App;
