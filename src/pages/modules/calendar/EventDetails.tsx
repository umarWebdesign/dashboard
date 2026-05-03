import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { Calendar, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, event: 'Team Standup', time: '10:00 AM', attendees: '5 people' },
  { id: 2, event: 'Client Presentation', time: '1:00 PM', attendees: '2 people' },
  { id: 3, event: 'Project Sync', time: '3:30 PM', attendees: '3 people' }
];

const columns = [ { key: 'event', header: 'Event' }, { key: 'time', header: 'Time' }, { key: 'attendees', header: 'Attendees' } ];

export function EventDetails() {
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

      <DataTable title="Event Details List" columns={columns} data={mockData} />
    </div>
  );
}
