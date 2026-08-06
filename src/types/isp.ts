export type UserStatus = 'Active' | 'Online' | 'Offline' | 'Disabled' | 'Expired' | 'Pending' | 'Upcoming';

export interface ISPUser {
  id: string;
  pppoeUser: string;
  pppoePass: string;
  contactPerson: string;
  mobile: string;
  comments?: string;
  
  // Billing details
  package: string;
  billDate: number; // e.g. 5 (5th of every month)
  netPrice: number;
  monthlyBill: number;
  fixedBill: number;
  billCount: number;
  thisMonthBill: number;
  paymentStatus: 'Paid' | 'Unpaid' | 'Partial';
  
  // Personal details
  fullName: string;
  fullNameBn?: string;
  area: string;
  nid?: string;
  email?: string;
  address: string;
  docFileUrl?: string; // NID / Photo / Document URL or base64 preview
  docFileName?: string;
  
  // System metadata
  joinDate: string; // YYYY-MM-DD
  expireDate: string; // YYYY-MM-DD
  status: UserStatus;
  lastOnline?: string;
  ipAddress?: string;
  macAddress?: string;
}

export interface ISPPackage {
  id: string;
  name: string;
  speed: number; // in Mbps
  price: number; // in BDT
  mikrotikProfile: string;
  description?: string;
  activeUsersCount?: number;
}

export interface BillCollection {
  id: string;
  invoiceId: string;
  pppoeUser: string;
  userName: string;
  amount: number;
  paymentMethod: 'Cash' | 'bKash' | 'Nagad' | 'Rocket' | 'Bank';
  date: string; // ISO string
  collectedBy: string;
  month: string; // e.g. "July 2026"
  notes?: string;
}

export interface AuthLog {
  id: string;
  timestamp: string;
  username: string;
  event: 'SUCCESS' | 'FAILED' | 'DISCONNECTED' | 'AUTO_DISABLED' | 'PAYMENT_RESTORED' | 'ROUTER_SYNC';
  message: string;
  ipAddress?: string;
  macAddress?: string;
}

export interface PingMetric {
  id: string;
  name: string;
  targetUrl: string;
  icon: string; // Lucide icon name or fontawesome identifier
  latency: number | null; // ms
  status: 'excellent' | 'fair' | 'poor' | 'down' | 'testing';
  lastChecked: string;
}

export interface MikrotikConfig {
  routerIp: string;
  port: number;
  username: string;
  password: string;
  autoKillSwitchEnabled: boolean;
  restApiEndpoint: string;
  isConnected: boolean;
  lastSyncedAt: string | null;
}

export type ViewFilter = 
  | 'dashboard'
  | 'All' 
  | 'New' 
  | 'Online' 
  | 'Offline' 
  | 'Disabled' 
  | 'Expired' 
  | 'Upcoming' 
  | 'Recovery' 
  | 'AuthLogs'
  | 'Packages'
  | 'MikrotikSettings'
  | 'OLTManagement'
  | 'InternetAccess'
  | 'NetworkTopology'
  | 'BillingLogs'
  | 'SmsEmailGateway'
  | 'UsageAnalytics'
  | 'InventoryManagement';
