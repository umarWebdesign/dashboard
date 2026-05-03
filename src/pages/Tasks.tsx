import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { CheckCircle2, CircleDashed, Clock, Filter, Plus } from 'lucide-react';

const tasks = [
  { id: 'TSK-001', title: 'Implement generic error handler', status: 'In Progress', priority: 'High', assignee: 'Umar Admin', due: 'Today' },
  { id: 'TSK-002', title: 'Design system review', status: 'To Do', priority: 'Medium', assignee: 'Sarah', due: 'Tomorrow' },
  { id: 'TSK-003', title: 'SOC2 Compliance audit', status: 'To Do', priority: 'High', assignee: 'Team', due: 'Next Week' },
  { id: 'TSK-004', title: 'Update internal documentation', status: 'Done', priority: 'Low', assignee: 'Umar Admin', due: 'Yesterday' },
  { id: 'TSK-005', title: 'Migrate legacy DB tables', status: 'In Progress', priority: 'Critical', assignee: 'Mike', due: 'Today' },
  { id: 'TSK-006', title: 'Weekly sync presentation', status: 'To Do', priority: 'Medium', assignee: 'Alice', due: 'Tomorrow' },
  { id: 'TSK-007', title: 'Client onboarding - Acme Corp', status: 'Done', priority: 'High', assignee: 'Umar Admin', due: 'Mon' },
];

export function Tasks() {
  return (
    <GlassCard className="col-span-12 p-0 flex flex-col" delay={0.1}>
      <div className="p-4 border-b border-black/[0.08] flex items-center justify-between bg-black/[0.03]">
        <div className="flex gap-4">
          <button className="text-sm font-medium text-black pb-4 border-b-2 border-primary -mb-4">All Tasks (34)</button>
          <button className="text-sm font-medium text-black/50 hover:text-black transition-colors pb-4 border-b-2 border-transparent -mb-4">My Tasks (12)</button>
          <button className="text-sm font-medium text-black/50 hover:text-black transition-colors pb-4 border-b-2 border-transparent -mb-4">Completed (89)</button>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-black/[0.03] hover:bg-black/[0.05] rounded-lg text-black transition-colors border border-black/[0.08]">
            <Filter className="w-3 h-3" /> Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-primary hover:bg-primary/90 rounded-lg text-black transition-colors">
            <Plus className="w-3 h-3" /> New Task
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr className="text-black/40 border-b border-black/[0.08] text-xs uppercase tracking-wider">
              <th className="py-3 px-6 font-medium">Task ID</th>
              <th className="py-3 px-6 font-medium">Title</th>
              <th className="py-3 px-6 font-medium">Status</th>
              <th className="py-3 px-6 font-medium">Priority</th>
              <th className="py-3 px-6 font-medium">Assignee</th>
              <th className="py-3 px-6 font-medium text-right">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, i) => (
              <tr key={t.id} className="border-b border-black/[0.04] hover:bg-black/[0.03] transition-colors group">
                <td className="py-3.5 px-6 font-mono text-xs text-black/50">{t.id}</td>
                <td className="py-3.5 px-6 font-medium text-black/90">{t.title}</td>
                <td className="py-3.5 px-6">
                  <div className="flex items-center gap-2">
                    {t.status === 'Done' ? <CheckCircle2 className="w-4 h-4 text-success" /> : 
                     t.status === 'In Progress' ? <Clock className="w-4 h-4 text-primary" /> : 
                     <CircleDashed className="w-4 h-4 text-black/40" />}
                    <span className="text-black/80 text-xs">{t.status}</span>
                  </div>
                </td>
                <td className="py-3.5 px-6">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                    t.priority === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                    t.priority === 'High' ? 'bg-accent/20 text-accent border border-accent/30' :
                    t.priority === 'Medium' ? 'bg-primary/20 text-primary border border-primary/30' :
                    'bg-black/[0.05] text-black/50 border border-black/[0.08]'
                  }`}>
                    {t.priority}
                  </span>
                </td>
                <td className="py-3.5 px-6">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-black/[0.1] to-black/[0.03] flex items-center justify-center text-[10px] font-bold">
                      {t.assignee.charAt(0)}
                    </div>
                    <span className="text-black/70 text-xs">{t.assignee}</span>
                  </div>
                </td>
                <td className="py-3.5 px-6 text-right font-mono text-xs text-black/50">{t.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-black/[0.08] flex justify-end text-xs text-black/40 font-mono">
        Showing 1-7 of 34 tasks
      </div>
    </GlassCard>
  );
}
