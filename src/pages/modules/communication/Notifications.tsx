import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { MessageSquare, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, sender: 'Design Team', subject: 'New prototypes ready for review', date: '10:30 AM' },
  { id: 2, sender: 'System', subject: 'Server backup completed successfully', date: 'Yesterday' },
  { id: 3, sender: 'Client Ops', subject: 'Weekly catch-up notes', date: 'Oct 12' }
];

const columns = [ { key: 'sender', header: 'Sender' }, { key: 'subject', header: 'Subject/Topic' }, { key: 'date', header: 'Date' } ];

export function Notifications() {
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

      <DataTable title="Notifications List" columns={columns} data={mockData} />
    </div>
  );
}
