import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Mon', value: 2400 },
  { name: 'Tue', value: 1398 },
  { name: 'Wed', value: 3800 },
  { name: 'Thu', value: 3908 },
  { name: 'Fri', value: 4800 },
  { name: 'Sat', value: 3800 },
  { name: 'Sun', value: 4300 },
];

export function RevenueChart() {
  return (
    <GlassCard className="col-span-12 lg:col-span-8 p-6 flex flex-col gap-6" delay={0.1}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-black/60 text-[13px] font-semibold uppercase tracking-wider mb-2">Total Revenue</h3>
          <div className="flex items-end gap-3">
            <span className="font-display text-5xl font-bold tracking-tighter">$42,593.00</span>
            <span className="flex items-center text-success text-sm font-medium mb-2">
              <ArrowUpRight className="w-4 h-4 mr-0.5" />
              +12.5%
            </span>
          </div>
        </div>
        <select className="bg-black/[0.03] border border-black/[0.08] rounded-lg px-3 py-1.5 text-sm text-black/80 outline-none focus:ring-2 focus:ring-white/20">
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="h-[280px] w-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(15, 23, 42, 0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(15, 23, 42, 0.4)', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(15, 23, 42, 0.4)', fontSize: 12 }} tickFormatter={(val) => `$${val/1000}k`} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(15, 23, 42, 0.1)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}
              itemStyle={{ color: '#0F172A' }}
            />
            <Area type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
