import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { Users, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, name: 'Acme Corp', industry: 'Software', revenue: '$5M - $10M' },
  { id: 2, name: 'Globex', industry: 'Manufacturing', revenue: '$10M+' },
  { id: 3, name: 'Soylent Corp', industry: 'Food & Beverage', revenue: '$1M - $5M' }
];

const columns = [ { key: 'name', header: 'Company Name' }, { key: 'industry', header: 'Industry' }, { key: 'revenue', header: 'Est. Revenue' } ];

export function Companies() {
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

      <DataTable title="Companies List" columns={columns} data={mockData} />
    </div>
  );
}
