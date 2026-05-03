import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Calendar as CalendarIcon, Check } from 'lucide-react';
import { motion } from 'motion/react';

const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const weekDates = [12, 13, 14, 15, 16, 17, 18];

export function CalendarWidget() {
  return (
    <GlassCard className="col-span-12 lg:col-span-4 p-6" delay={0.6}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-black text-lg font-bold tracking-tight">Schedule</h3>
        <CalendarIcon className="w-4 h-4 text-black/40" />
      </div>

      <div className="flex justify-between mb-6">
        {days.map((day, i) => {
          const isToday = weekDates[i] === 15;
          return (
            <div key={day} className="flex flex-col items-center gap-2">
              <span className="text-[10px] text-black/50">{day}</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors cursor-pointer ${isToday ? 'bg-primary text-black shadow-[0_0_15px_rgba(10,132,255,0.4)]' : 'hover:bg-black/[0.05] text-black/80'}`}>
                {weekDates[i]}
              </div>
              {i === 2 || i === 5 ? <div className="w-1 h-1 bg-secondary rounded-full" /> : <div className="w-1 h-1 bg-transparent" />}
            </div>
          );
        })}
      </div>

      <div className="space-y-3">
        <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-3 hover:bg-black/[0.05] transition-colors cursor-pointer relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
          <p className="text-sm text-black font-medium mb-1">Design Sync</p>
          <p className="text-xs text-black/50">10:00 AM - 11:30 AM</p>
        </div>
        <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-3 hover:bg-black/[0.05] transition-colors cursor-pointer relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary" />
          <p className="text-sm text-black font-medium mb-1">Product Review</p>
          <p className="text-xs text-black/50">2:00 PM - 3:00 PM</p>
        </div>
      </div>
    </GlassCard>
  );
}
