import React from 'react';
import { motion } from 'motion/react';
import { Users, UserPlus, PhoneCall, TrendingUp, Plus } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { DataTable } from '../../components/ui/DataTable';
import { GlassCard } from '../../components/ui/GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const chartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 6890 },
  { name: 'Jun', value: 8390 },
  { name: 'Jul', value: 9490 },
];

const leadsData = [
  { id: 'LD-1029', name: 'Acme Corp', contact: 'Alice Smith', value: '$12,000', status: 'Negotiation', probability: '80%' },
  { id: 'LD-1030', name: 'Globex Inc', contact: 'Bob Johnson', value: '$8,500', status: 'Proposal', probability: '40%' },
  { id: 'LD-1031', name: 'Initech', contact: 'Carol Williams', value: '$4,200', status: 'Discovery', probability: '10%' },
  { id: 'LD-1032', name: 'Soylent', contact: 'David Brown', value: '$24,000', status: 'Closed Won', probability: '100%' },
  { id: 'LD-1033', name: 'Umbrella Corp', contact: 'Eve Davis', value: '$9,300', status: 'Negotiation', probability: '75%' },
];

const columns = [
  { key: 'name', header: 'Company' },
  { key: 'contact', header: 'Contact Person' },
  { key: 'value', header: 'Deal Value', sortable: true },
  { 
    key: 'status', 
    header: 'Stage',
    render: (item: any) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
        item.status === 'Closed Won' ? 'bg-emerald-100 text-emerald-700' :
        item.status === 'Negotiation' ? 'bg-amber-100 text-amber-700' :
        item.status === 'Proposal' ? 'bg-blue-100 text-blue-700' :
        'bg-gray-100 text-gray-700'
      }`}>
        {item.status}
      </span>
    )
  },
  { key: 'probability', header: 'Win Probability' }
];

export function CrmDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Contacts" 
          value="12,849" 
          change={12.5} 
          trend="up" 
          icon={<Users />}
          data={chartData}
          delay={0}
        />
        <MetricCard 
          title="New Leads" 
          value="3,291" 
          change={8.2} 
          trend="up" 
          icon={<UserPlus />}
          data={chartData}
          delay={0.1}
        />
        <MetricCard 
          title="Calls Made" 
          value="1,492" 
          change={-2.4} 
          trend="down" 
          icon={<PhoneCall />}
          data={chartData}
          delay={0.2}
        />
        <MetricCard 
          title="Win Rate" 
          value="24.8%" 
          change={4.1} 
          trend="up" 
          icon={<TrendingUp />}
          data={chartData}
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="font-semibold text-gray-900 mb-6">Revenue Pipeline Forecast</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(val) => `$${val/1000}k`} />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(0,0,0,0.02)'}}
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}
                />
                <Bar dataKey="value" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col">
          <h3 className="font-semibold text-gray-900 mb-6">Pipeline by Stage</h3>
          <div className="flex-1 flex flex-col justify-center gap-4">
            {[
              { stage: 'Discovery', count: 142, color: 'bg-gray-400' },
              { stage: 'Proposal', count: 83, color: 'bg-blue-400' },
              { stage: 'Negotiation', count: 42, color: 'bg-amber-400' },
              { stage: 'Closed Won', count: 18, color: 'bg-emerald-400' }
            ].map(item => (
              <div key={item.stage} className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{item.stage}</span>
                  <span className="text-gray-500">{item.count} deals</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / 285) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <DataTable 
        title="Active Deals Pipeline" 
        columns={columns} 
        data={leadsData} 
        actions={<button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all flex items-center gap-2"><Plus className="w-4 h-4"/> New Deal</button>}
      />
    </div>
  );
}
