import React from 'react';
import { RevenueChart } from '../components/widgets/RevenueChart';
import { UserGrowthChart } from '../components/widgets/UserGrowthChart';
import { AiAssistantPanel } from '../components/widgets/AiAssistantPanel';
import { GlassCard } from '../components/ui/GlassCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const pieData = [
  { name: 'Enterprise', value: 400 },
  { name: 'Pro', value: 300 },
  { name: 'Basic', value: 300 },
  { name: 'Free', value: 200 },
];
const COLORS = ['#0A84FF', '#BF5AF2', '#32ADE6', '#30D158'];

export function Analytics() {
  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Top row of mini metric cards */}
      {[
         { name: 'Avg. Revenue Per User', val: '$142.00', inc: '+12%' },
         { name: 'Churn Rate', val: '1.2%', dec: '-0.4%' },
         { name: 'Customer LTV', val: '$4,120', inc: '+8%' },
         { name: 'CAC', val: '$420', dec: '-15%' },
      ].map((k, i) => (
         <GlassCard key={i} className="col-span-12 sm:col-span-6 md:col-span-3 p-4 flex flex-col justify-between" delay={0.05 * i}>
            <p className="text-[11px] text-black/50 uppercase tracking-wider font-semibold mb-2">{k.name}</p>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-display font-semibold text-black">{k.val}</span>
              {k.inc ? 
                <span className="text-xs font-medium text-success bg-success/10 px-1.5 py-0.5 rounded">{k.inc}</span> : 
                <span className="text-xs font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">{k.dec}</span>
              }
            </div>
         </GlassCard>
      ))}

      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
         <RevenueChart />
         <div className="grid grid-cols-2 gap-6">
           <GlassCard className="col-span-2 md:col-span-1 p-6" delay={0.3}>
              <h3 className="text-sm font-semibold text-black/90 mb-4">Plan Distribution</h3>
              <div className="h-[180px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(10,10,12,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-2">
                 {pieData.map((entry, index) => (
                   <div key={index} className="flex items-center gap-1.5 test-xs">
                     <span className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[index]}}/>
                     <span className="text-[10px] text-black/50">{entry.name}</span>
                   </div>
                 ))}
              </div>
           </GlassCard>
           
           <div className="col-span-2 md:col-span-1">
             <UserGrowthChart />
           </div>
         </div>
      </div>
      
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <AiAssistantPanel />
        <GlassCard className="p-6 flex-1 flex flex-col" delay={0.5}>
           <h3 className="text-sm font-semibold text-black/90 mb-4">Traffic Sources</h3>
           <div className="flex-1 flex flex-col gap-4">
              {[
                { source: 'Direct', val: 45, color: 'bg-primary' },
                { source: 'Organic Search', val: 32, color: 'bg-secondary' },
                { source: 'Referral', val: 18, color: 'bg-primary' },
                { source: 'Social', val: 5, color: 'bg-success' },
              ].map((s, i) => (
                 <div key={i} className="flex flex-col gap-1.5">
                   <div className="flex justify-between text-xs">
                     <span className="text-black/70">{s.source}</span>
                     <span className="text-black font-mono">{s.val}%</span>
                   </div>
                   <div className="h-1.5 w-full bg-black/[0.03] rounded-full overflow-hidden">
                     <div className={`h-full ${s.color} rounded-full`} style={{width: `${s.val}%`}} />
                   </div>
                 </div>
              ))}
           </div>
        </GlassCard>
      </div>
    </div>
  );
}
