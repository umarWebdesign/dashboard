import React from 'react';
import { GoalProgressWidget } from '../components/widgets/GoalProgressWidget';
import { GlassCard } from '../components/ui/GlassCard';

export function Goals() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <GoalProgressWidget />
      <GlassCard className="col-span-12 lg:col-span-4 p-6 flex flex-col items-center justify-center text-center text-black/50 border-dashed border border-black/[0.08] bg-transparent shadow-none hover:bg-black/[0.03] hover:text-black transition-colors cursor-pointer" delay={0.2} hover={false}>
        <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center mb-3 text-lg font-light">+</div>
        <p className="font-medium">Add New Objective</p>
      </GlassCard>
    </div>
  );
}
