import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, DollarSign, Package, TrendingUp } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { DataTable } from '../../components/ui/DataTable';
import { GlassCard } from '../../components/ui/GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const salesData = [
  { name: 'Mon', revenue: 4000, orders: 24 },
  { name: 'Tue', revenue: 3000, orders: 18 },
  { name: 'Wed', revenue: 5000, orders: 35 },
  { name: 'Thu', revenue: 2780, orders: 12 },
  { name: 'Fri', revenue: 6890, orders: 48 },
  { name: 'Sat', revenue: 8390, orders: 60 },
  { name: 'Sun', revenue: 9490, orders: 75 },
];

const sourceData = [
  { name: 'Direct', value: 400 },
  { name: 'Social', value: 300 },
  { name: 'Search', value: 300 },
  { name: 'Referral', value: 200 },
];
const COLORS = ['#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD'];

const ordersData = [
  { id: 'ORD-5892', customer: 'Alice Smith', product: 'Premium Plan (Annual)', amount: '$120.00', status: 'Completed', date: 'Oct 24' },
  { id: 'ORD-5893', customer: 'Bob Johnson', product: 'Starter Plan (Monthly)', amount: '$15.00', status: 'Pending', date: 'Oct 24' },
  { id: 'ORD-5894', customer: 'Carol Williams', product: 'Enterprise Setup', amount: '$4,200.00', status: 'Completed', date: 'Oct 23' },
  { id: 'ORD-5895', customer: 'David Brown', product: 'Consulting Block', amount: '$600.00', status: 'Failed', date: 'Oct 23' },
];

const columns = [
  { key: 'id', header: 'Order ID' },
  { key: 'customer', header: 'Customer' },
  { key: 'product', header: 'Product' },
  { key: 'amount', header: 'Amount' },
  { 
    key: 'status', 
    header: 'Status',
    render: (item: any) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
        item.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
        item.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
        item.status === 'Failed' ? 'bg-rose-100 text-rose-700' :
        'bg-gray-100 text-gray-700'
      }`}>
        {item.status}
      </span>
    )
  },
  { key: 'date', header: 'Date' }
];

export function EcommerceDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Revenue" 
          value="$45,231" 
          change={20.1} 
          trend="up" 
          icon={<DollarSign />}
        />
        <MetricCard 
          title="Orders" 
          value="1,294" 
          change={12.4} 
          trend="up" 
          icon={<ShoppingCart />}
        />
        <MetricCard 
          title="Avg. Order Value" 
          value="$34.95" 
          change={-2.1} 
          trend="down" 
          icon={<TrendingUp />}
        />
        <MetricCard 
          title="Active Products" 
          value="48" 
          change={0} 
          trend="neutral" 
          icon={<Package />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="font-semibold text-gray-900 mb-6">Revenue & Orders Overview</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(val) => `$${val}`} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col">
          <h3 className="font-semibold text-gray-900 mb-6">Traffic Sources</h3>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full flex justify-between gap-2 mt-4 px-4 text-sm">
              {sourceData.map((entry, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 mb-1 text-gray-500">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-xs">{entry.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{((entry.value / 1200) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      <DataTable 
        title="Recent Orders" 
        columns={columns} 
        data={ordersData} 
      />
    </div>
  );
}
