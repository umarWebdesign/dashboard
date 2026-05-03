import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Clock, CheckCircle2, AlertCircle, Plus, MoreHorizontal, MessageSquare, Paperclip } from 'lucide-react';

const projects = [
  { id: 1, title: 'Redesign Landing Page', status: 'In Progress', progress: 65, team: ['US', 'JD'], dueDate: 'Oct 24', comments: 4, files: 2 },
  { id: 2, title: 'API Integration', status: 'To Do', progress: 0, team: ['AB', 'MK'], dueDate: 'Nov 12', comments: 0, files: 1 },
  { id: 3, title: 'User Onboarding Flow', status: 'Review', progress: 90, team: ['US'], dueDate: 'Oct 15', comments: 12, files: 5 },
  { id: 4, title: 'Database Migration', status: 'Done', progress: 100, team: ['MK', 'JD'], dueDate: 'Oct 01', comments: 3, files: 0 },
  { id: 5, title: 'Security Audit', status: 'To Do', progress: 0, team: ['MK'], dueDate: 'Nov 20', comments: 1, files: 0 },
  { id: 6, title: 'Mobile App Wireframes', status: 'In Progress', progress: 40, team: ['US', 'AB'], dueDate: 'Oct 30', comments: 8, files: 12 },
  { id: 7, title: 'Email Templates', status: 'Review', progress: 95, team: ['JD'], dueDate: 'Oct 18', comments: 2, files: 3 },
];

const priorityColors: Record<string, string> = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-blue-100 text-blue-700'
};

export function Kanban() {
  const columns = ['To Do', 'In Progress', 'Review', 'Done'];

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {['US', 'JD', 'MK', 'AB'].map((initials, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-700 z-10 hover:z-20 transition-transform hover:scale-110 cursor-pointer">
                {initials}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400 z-10 hover:z-20 transition-transform hover:scale-110 cursor-pointer border-dashed">
              <Plus className="w-3 h-3" />
            </div>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <button className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Only my issues</button>
        </div>
        
        <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Create Task
        </button>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 no-scrollbar">
        {columns.map((status, idx) => {
          const colTasks = projects.filter(p => p.status === status);
          return (
            <GlassCard key={status} className="w-[320px] shrink-0 p-4 bg-gray-50/50 flex flex-col gap-4 border border-black/[0.04]">
              <div className="flex items-center justify-between pb-2 border-b border-black/[0.04]">
                <h3 className="font-semibold text-gray-800 text-sm">{status}</h3>
                <span className="bg-white px-2 py-0.5 rounded-full text-xs font-medium border border-gray-200 text-gray-500">
                  {colTasks.length}
                </span>
              </div>
              
              <div className="flex flex-col gap-3 flex-1 overflow-y-auto no-scrollbar">
                {colTasks.map((project, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={project.id} 
                    className="bg-white p-4 rounded-xl shadow-sm border border-black/[0.04] flex flex-col gap-3 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-black/[0.08] transition-all group"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{project.dueDate}</span>
                        <h4 className="font-medium text-gray-900 text-sm leading-snug group-hover:text-primary transition-colors">{project.title}</h4>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${project.progress === 100 ? 'bg-emerald-500' : 'bg-primary'}`} 
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    
                    <div className="flex justify-between items-center pt-2 border-t border-gray-50 mt-1">
                      <div className="flex items-center gap-3 text-gray-400">
                        {project.comments > 0 && (
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span className="text-xs font-medium text-gray-500">{project.comments}</span>
                          </div>
                        )}
                        {project.files > 0 && (
                          <div className="flex items-center gap-1">
                            <Paperclip className="w-3.5 h-3.5" />
                            <span className="text-xs font-medium text-gray-500">{project.files}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex -space-x-1.5">
                        {project.team.map((initials, i) => (
                          <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-tr from-gray-100 to-gray-200 border-2 border-white flex items-center justify-center text-[9px] font-bold text-gray-600 z-10 hover:z-20 transition-transform hover:scale-110">
                            {initials}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                <button className="mt-2 py-2 flex items-center justify-center gap-2 text-sm text-gray-400 hover:bg-gray-100/50 hover:text-gray-600 rounded-lg transition-colors border border-transparent border-dashed hover:border-gray-300">
                  <Plus className="w-4 h-4" /> Add Task
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
