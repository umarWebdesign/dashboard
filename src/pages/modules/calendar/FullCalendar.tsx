import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

export function FullCalendar() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  // Generate dummy days
  const calendarDays = Array.from({ length: 35 }, (_, i) => i - 2);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          
          <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-white">
            <button className="p-1 hover:bg-gray-100 rounded text-gray-600"><ChevronLeft className="w-4 h-4" /></button>
            <button className="p-1 hover:bg-gray-100 rounded text-gray-600"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white/50 p-1 rounded-xl border border-black/5">
            <button className="px-4 py-1.5 text-sm font-medium bg-white shadow-sm border border-black/5 rounded-lg text-gray-900">Month</button>
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Week</button>
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Day</button>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Event
          </button>
        </div>
      </div>

      <GlassCard className="flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-100">
          {days.map(d => (
            <div key={d} className="p-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500 border-r border-gray-100 last:border-r-0">
              {d}
            </div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-7 overflow-y-auto">
          {calendarDays.map((d, i) => (
            <div key={i} className={`min-h-[100px] border-r border-b border-gray-100 p-2 ${d <= 0 || d > 31 ? 'bg-gray-50/50' : ''}`}>
              <span className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full ${d === 14 ? 'bg-primary text-white shadow-sm' : 'text-gray-700'}`}>
                {d > 0 && d <= 31 ? d : ''}
              </span>
              
              {/* Dummy Events */}
              {d === 10 && (
                <div className="mt-1 p-1 px-2 text-[10px] bg-blue-100 text-blue-700 rounded font-medium truncate">Product Review</div>
              )}
              {d === 14 && (
                <div className="mt-1 flex flex-col gap-1">
                  <div className="p-1 px-2 text-[10px] bg-emerald-100 text-emerald-700 rounded font-medium truncate">Team Lunch</div>
                  <div className="p-1 px-2 text-[10px] bg-rose-100 text-rose-700 rounded font-medium truncate">Quarterly Planning</div>
                </div>
              )}
              {d === 25 && (
                <div className="mt-1 p-1 px-2 text-[10px] bg-amber-100 text-amber-700 rounded font-medium truncate">Design Sync</div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
