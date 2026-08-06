import React, { useState } from 'react';
import { useISP } from '../context/ISPContext';
import { BillCollection } from '../types/isp';
import { Receipt, Search, Printer, Calendar, User, Banknote, Clock, Download, ChevronUp, ChevronDown } from 'lucide-react';

type SortField = 'date' | 'user' | 'amount';
type SortDirection = 'asc' | 'desc';

export const BillingLogPanel: React.FC = () => {
  const { collections, searchQuery } = useISP();
  const [filterMonth, setFilterMonth] = useState<string>('All');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const months = ['All', ...Array.from(new Set(collections.map(c => c.month)))];

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'date' ? 'desc' : 'asc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronDown className="w-3 h-3 text-slate-300 inline-block ml-1" />;
    return sortDirection === 'asc' ? 
      <ChevronUp className="w-3 h-3 text-slate-700 inline-block ml-1" /> : 
      <ChevronDown className="w-3 h-3 text-slate-700 inline-block ml-1" />;
  };

  const filteredCollections = collections.filter(collection => {
    const matchesSearch = 
      collection.pppoeUser.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.invoiceId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesMonth = filterMonth === 'All' || collection.month === filterMonth;

    return matchesSearch && matchesMonth;
  }).sort((a, b) => {
    let result = 0;
    if (sortField === 'date') {
      result = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else if (sortField === 'user') {
      result = a.userName.localeCompare(b.userName);
    } else if (sortField === 'amount') {
      result = a.amount - b.amount;
    }
    return sortDirection === 'asc' ? result : -result;
  });

  const handleExportCSV = () => {
    if (filteredCollections.length === 0) return;

    const headers = ['Invoice ID', 'Date', 'User ID (PPPoE)', 'User Name', 'Month', 'Amount', 'Payment Method'];
    const csvRows = [headers.join(',')];

    filteredCollections.forEach(coll => {
      const row = [
        coll.invoiceId,
        new Date(coll.date).toLocaleString().replace(/,/g, ''),
        coll.pppoeUser,
        `"${coll.userName}"`,
        coll.month,
        coll.amount,
        coll.paymentMethod
      ];
      csvRows.push(row.join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `billing_logs_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = (collection: BillCollection) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <html>
        <head>
          <title>Invoice - ${collection.invoiceId}</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; color: #1e293b; line-height: 1.5; padding: 40px; }
            .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; }
            .logo { font-size: 24px; font-weight: bold; color: #0f766e; }
            .title { font-size: 20px; color: #475569; margin-top: 10px; }
            .details { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .details-group { margin-bottom: 10px; }
            .label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
            .value { font-size: 16px; font-weight: 500; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
            th { text-align: left; padding: 12px; border-bottom: 2px solid #e2e8f0; color: #64748b; font-size: 14px; text-transform: uppercase; }
            td { padding: 16px 12px; border-bottom: 1px solid #e2e8f0; font-size: 16px; }
            .total-row { font-weight: bold; font-size: 18px; }
            .footer { text-align: center; color: #64748b; font-size: 14px; margin-top: 60px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">Z-Online ISP</div>
            <div class="title">Payment Receipt</div>
          </div>
          
          <div class="details">
            <div>
              <div class="details-group">
                <div class="label">Invoice No.</div>
                <div class="value">#${collection.invoiceId}</div>
              </div>
              <div class="details-group">
                <div class="label">Payment Date</div>
                <div class="value">${new Date(collection.date).toLocaleString()}</div>
              </div>
              <div class="details-group">
                <div class="label">Collected By</div>
                <div class="value">${collection.collectedBy}</div>
              </div>
            </div>
            <div style="text-align: right;">
              <div class="details-group">
                <div class="label">Billed To</div>
                <div class="value">${collection.userName}</div>
              </div>
              <div class="details-group">
                <div class="label">User ID (PPPoE)</div>
                <div class="value">${collection.pppoeUser}</div>
              </div>
              <div class="details-group">
                <div class="label">Billing Month</div>
                <div class="value">${collection.month}</div>
              </div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Payment Method</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Internet Bill Collection - ${collection.month}</td>
                <td>${collection.paymentMethod}</td>
                <td style="text-align: right;">৳ ${collection.amount}</td>
              </tr>
              <tr class="total-row">
                <td colspan="2" style="text-align: right; padding-top: 20px;">Total Paid</td>
                <td style="text-align: right; color: #0f766e; padding-top: 20px;">৳ ${collection.amount}</td>
              </tr>
            </tbody>
          </table>

          <div class="footer">
            <p>Thank you for your payment!</p>
            <p>If you have any questions concerning this invoice, contact our support.</p>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
  };

  const totalAmount = filteredCollections.reduce((sum, coll) => sum + coll.amount, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-140px)]">
      <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
        <div className="flex items-center space-x-3 text-slate-800">
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">Billing & Collections Log</h2>
            <p className="text-xs text-slate-500">Track all received payments and generate invoices</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={handleExportCSV}
            className="hidden sm:flex items-center bg-white border border-slate-300 shadow-sm px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors mr-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            title="Export to CSV"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>

          <select
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="w-full sm:w-40 border-slate-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500 text-sm py-2 px-3 bg-white"
          >
            {months.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <div className="bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-100 flex items-center shrink-0">
            <span className="text-sm text-emerald-600 font-medium">Total:</span>
            <span className="ml-2 text-lg font-bold text-emerald-700">৳ {totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar p-0">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
            <tr className="text-slate-500 font-medium border-b border-slate-200">
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('date')}>
                Invoice / Date <SortIcon field="date" />
              </th>
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('user')}>
                User Details <SortIcon field="user" />
              </th>
              <th className="px-6 py-4">Month</th>
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => handleSort('amount')}>
                Amount / Method <SortIcon field="amount" />
              </th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCollections.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <Receipt className="w-10 h-10 text-slate-300 mb-3" />
                    <p>No billing records found matching your criteria.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredCollections.map((coll) => (
                <tr key={coll.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div>
                        <div className="font-medium text-slate-800">#{coll.invoiceId}</div>
                        <div className="text-xs text-slate-500 flex items-center mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(coll.date).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-800">{coll.userName}</div>
                    <div className="text-xs text-slate-500 flex items-center mt-1">
                      <User className="w-3 h-3 mr-1" />
                      {coll.pppoeUser}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {coll.month}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-emerald-600">৳ {coll.amount}</div>
                    <div className="text-xs text-slate-500 mt-1">{coll.paymentMethod}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handlePrint(coll)}
                      className="inline-flex items-center px-3 py-1.5 border border-slate-300 shadow-sm text-xs font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
                      title="Print Invoice"
                    >
                      <Printer className="h-4 w-4 mr-1.5" />
                      Print Invoice
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
