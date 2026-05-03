import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { DollarSign, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, description: 'Software Subscriptions', date: 'Oct 01, 2023', amount: '-$145.00', type: 'Expense' },
  { id: 2, description: 'Client Consulting', date: 'Oct 05, 2023', amount: '+$2,500.00', type: 'Income' },
  { id: 3, description: 'Office Supplies', date: 'Oct 08, 2023', amount: '-$45.50', type: 'Expense' }
];

const columns = [ { key: 'description', header: 'Description' }, { key: 'date', header: 'Date' }, { key: 'amount', header: 'Amount' }, { key: 'type', header: 'Type' } ];

export function PaymentHistory() {
  return (
    <div className="flex flex-col gap-6 w-full h-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div></div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl text-sm font-medium hover:bg-white transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create New
          </button>
        </div>
      </div>

      <DataTable title="Payment History List" columns={columns} data={mockData} />
    </div>
  );
}
