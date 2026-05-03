import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { BarChart3, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, metric: 'Organic Search', value: '4,521', change: '+12%' },
  { id: 2, metric: 'Direct', value: '2,100', change: '+5%' },
  { id: 3, metric: 'Referral', value: '850', change: '-2%' }
];

const columns = [ { key: 'metric', header: 'Metric / Source' }, { key: 'value', header: 'Value' }, { key: 'change', header: 'Change' } ];

export function Conversion() {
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

      <DataTable title="Conversion List" columns={columns} data={mockData} />
    </div>
  );
}
