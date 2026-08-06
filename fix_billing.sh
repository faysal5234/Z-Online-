cat << 'INNER_EOF' > replacement.txt
import React, { useState } from 'react';
import { useISP } from '../context/ISPContext';
import { BillCollection } from '../types/isp';
import { Receipt, Search, Printer, Calendar, User, DollarSign, Clock, Download, ChevronUp, ChevronDown } from 'lucide-react';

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
INNER_EOF

sed -i '1,/  const handlePrint/!b;//!d;/^  const handlePrint/r replacement.txt' src/components/BillingLogPanel.tsx
# clean up the old top
sed -i '1,/type SortField/ { /type SortField/!d; }' src/components/BillingLogPanel.tsx
# actually prepending the missing imports
sed -i '1i\import React, { useState } from '"'react'"';\nimport { useISP } from '"'../context/ISPContext'"';\nimport { BillCollection } from '"'../types/isp'"';\nimport { Receipt, Search, Printer, Calendar, User, DollarSign, Clock, Download, ChevronUp, ChevronDown } from '"'lucide-react'"';\n' src/components/BillingLogPanel.tsx

