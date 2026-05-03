import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { MetricCard } from '../../../components/ui/MetricCard';
import { DollarSign, ArrowUpRight, CreditCard, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const revenueData = [
  { name: 'Mon', sub: 4000, ad: 2400 },
  { name: 'Tue', sub: 4500, ad: 1398 },
  { name: 'Wed', sub: 5000, ad: 6800 },
  { name: 'Thu', sub: 6500, ad: 3908 },
  { name: 'Fri', sub: 6000, ad: 4800 },
  { name: 'Sat', sub: 5500, ad: 3800 },
  { name: 'Sun', sub: 7000, ad: 4300 },
];

export function Revenue() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard title="Total Revenue" value="$45,231.89" change={20.1} icon={<DollarSign />} trend="up" />
        <MetricCard title="Subscriptions" value="$32,104.00" change={15.2} icon={<CreditCard />} trend="up" />
        <MetricCard title="Ad Revenue" value="$13,127.89" change={8.4} icon={<Activity />} trend="up" />
      </div>

      <GlassCard className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-gray-800">Revenue Breakdown</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-primary"/><span className="text-xs text-gray-600">Subscriptions</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-400"/><span className="text-xs text-gray-600">Ad Revenue</span></div>
          </div>
        </div>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dx={-10} tickFormatter={(v)=> `$${v / 1000}k`}/>
                <Tooltip cursor={{ stroke: '#8b5cf6', strokeWidth: 1, strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="sub" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorSub)" />
                <Area type="monotone" dataKey="ad" stroke="#34d399" strokeWidth={3} fillOpacity={1} fill="url(#colorAd)" />
              </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}
