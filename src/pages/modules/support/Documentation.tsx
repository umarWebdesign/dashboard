import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { LifeBuoy, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, ticket: 'How to reset my password?', category: 'Account Info', status: 'Published' },
  { id: 2, ticket: 'Billing cycle issues', category: 'Billing', status: 'In Progress' },
  { id: 3, ticket: 'API Rate Limits', category: 'Developers', status: 'Resolved' }
];

const columns = [ { key: 'ticket', header: 'Ticket / Article' }, { key: 'category', header: 'Category' }, { key: 'status', header: 'Status' } ];

export function Documentation() {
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

      <DataTable title="Documentation List" columns={columns} data={mockData} />
    </div>
  );
}
