import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { FolderKanban, Plus, Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, task: 'Design new landing page', assignee: 'Alice', dueDate: 'Nov 01, 2023', priority: 'High' },
  { id: 2, task: 'Update API docs', assignee: 'Bob', dueDate: 'Nov 05, 2023', priority: 'Medium' },
  { id: 3, task: 'Fix navigation bug', assignee: 'Charlie', dueDate: 'Oct 28, 2023', priority: 'Urgent' }
];

const columns = [ { key: 'task', header: 'Task / Item' }, { key: 'assignee', header: 'Assignee' }, { key: 'dueDate', header: 'Due Date' }, { key: 'priority', header: 'Priority' } ];

export function Timeline() {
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

      <DataTable title="Timeline List" columns={columns} data={mockData} />
    </div>
  );
}
