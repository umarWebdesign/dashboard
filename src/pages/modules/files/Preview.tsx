import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { Folder, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, name: 'Brand_Assets_V2.zip', size: '24.5 MB', updated: 'Today, 2:15 PM' },
  { id: 2, name: 'Q3_Financial_Report.pdf', size: '3.2 MB', updated: 'Yesterday' },
  { id: 3, name: 'Homepage_Mockup.fig', size: '12.8 MB', updated: 'Oct 10, 2023' }
];

const columns = [ { key: 'name', header: 'File Name' }, { key: 'size', header: 'Size' }, { key: 'updated', header: 'Last Modified' } ];

export function Preview() {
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

      <DataTable title="Preview List" columns={columns} data={mockData} />
    </div>
  );
}
