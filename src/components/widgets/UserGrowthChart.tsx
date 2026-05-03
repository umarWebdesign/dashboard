import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const data = [
  { name: 'M', value: 12 },
  { name: 'T', value: 34 },
  { name: 'W', value: 24 },
  { name: 'T', value: 45 },
  { name: 'F', value: 38 },
  { name: 'S', value: 50 },
  { name: 'S', value: 65 },
];

export function UserGrowthChart() {
  return (
    <GlassCard className="col-span-12 lg:col-span-4 p-6 flex flex-col justify-between" delay={0.5}>
      <div className="mb-4">
        <h3 className="text-black text-lg font-bold tracking-tight">Acquisition</h3>
        <p className="text-xs text-black/50">New users this week</p>
      </div>

      <div className="flex-1 w-full h-[140px] mt-2 border-b border-black/[0.04] pb-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '8px' }}
              itemStyle={{ color: '#0F172A', fontSize: '12px' }}
              labelStyle={{ display: 'none' }}
            />
            <Bar 
              dataKey="value" 
              fill="var(--color-primary)" 
              radius={[4, 4, 4, 4]} 
              className="hover:opacity-80 transition-opacity"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-between items-center mt-4">
        <div>
          <div className="text-xs text-black/50 mb-1">Total</div>
          <div className="font-display text-xl font-semibold">268</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-black/50 mb-1">Avg. Daily</div>
          <div className="font-display text-xl font-semibold text-secondary">38</div>
        </div>
      </div>
    </GlassCard>
  );
}
