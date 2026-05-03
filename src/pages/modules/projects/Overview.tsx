import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { MetricCard } from '../../../components/ui/MetricCard';
import { FolderKanban, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { DataTable } from '../../../components/ui/DataTable';

const projectsData = [
  { id: 'PRJ-01', name: 'Website Redesign', status: 'In Progress', progress: 65, team: '4 members', dueDate: 'Oct 24, 2023' },
  { id: 'PRJ-02', name: 'Mobile App V2', status: 'Planning', progress: 15, team: '6 members', dueDate: 'Nov 12, 2023' },
  { id: 'PRJ-03', name: 'Marketing Campaign', status: 'At Risk', progress: 40, team: '3 members', dueDate: 'Oct 15, 2023' },
  { id: 'PRJ-04', name: 'Database Migration', status: 'Completed', progress: 100, team: '2 members', dueDate: 'Sep 30, 2023' },
];

const columns = [
  { key: 'name', header: 'Project Name' },
  { key: 'status', header: 'Status', render: (item: any) => (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
      item.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
      item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
      item.status === 'At Risk' ? 'bg-rose-100 text-rose-700' :
      'bg-gray-100 text-gray-700'
    }`}>{item.status}</span>
  )},
  { key: 'progress', header: 'Progress', render: (item: any) => (
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
      <div className="h-full bg-primary" style={{ width: `${item.progress}%` }} />
    </div>
  )},
  { key: 'team', header: 'Team' },
  { key: 'dueDate', header: 'Due Date' },
];

export function Overview() {
  return (
    <div className="flex flex-col gap-6">
      <div></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Active Projects" value="12" change={2} icon={<FolderKanban />} trend="up" />
        <MetricCard title="Completed" value="48" change={12} icon={<CheckCircle2 />} trend="up" />
        <MetricCard title="Pending Review" value="5" change={-1} icon={<Clock />} trend="down" />
        <MetricCard title="At Risk" value="2" change={0} icon={<AlertCircle />} trend="neutral" />
      </div>

      <DataTable title="Recent Projects" columns={columns} data={projectsData} />
    </div>
  );
}
