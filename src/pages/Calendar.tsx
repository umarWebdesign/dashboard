import React from 'react';
import { CalendarWidget } from '../components/widgets/CalendarWidget';
import { GlassCard } from '../components/ui/GlassCard';

export function Calendar() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 flex flex-col">
        <GlassCard className="p-6 flex-1 min-h-[400px]" delay={0.1}>
          <h3 className="text-black font-semibold mb-4 text-lg">Weekly Schedule</h3>
          <p className="text-black/50 text-sm">Your team events and daily agendas will be populated here.</p>
        </GlassCard>
      </div>
      <CalendarWidget />
    </div>
  );
}
