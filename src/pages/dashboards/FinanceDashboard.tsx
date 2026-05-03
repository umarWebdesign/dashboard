import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, LineChart, TrendingUp, TrendingDown, Eye } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { DataTable } from '../../components/ui/DataTable';
import { GlassCard } from '../../components/ui/GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const cashflowData = [
  { name: 'Jan', income: 4000, expenses: 2400 },
  { name: 'Feb', income: 3000, expenses: 1398 },
  { name: 'Mar', income: 5000, expenses: 9800 },
  { name: 'Apr', income: 2780, expenses: 3908 },
  { name: 'May', income: 1890, expenses: 4800 },
  { name: 'Jun', income: 2390, expenses: 3800 },
  { name: 'Jul', income: 3490, expenses: 4300 },
];

const transactionsData = [
  { id: 'TX-9021', description: 'Stripe Payout', amount: '+$14,200.00', status: 'Completed', date: 'Oct 24', category: 'Income' },
  { id: 'TX-9022', description: 'AWS Hosting', amount: '-$1,240.00', status: 'Completed', date: 'Oct 23', category: 'Infrastructure' },
  { id: 'TX-9023', description: 'Marketing Ads', amount: '-$3,500.00', status: 'Pending', date: 'Oct 22', category: 'Marketing' },
  { id: 'TX-9024', description: 'Software Subscriptions', amount: '-$850.00', status: 'Completed', date: 'Oct 20', category: 'Operations' },
];

const columns = [
  { key: 'description', header: 'Description' },
  { key: 'date', header: 'Date' },
  { 
    key: 'category', 
    header: 'Category',
    render: (item: any) => (
      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
        {item.category}
      </span>
    )
  },
  { 
    key: 'amount', 
    header: 'Amount',
    render: (item: any) => (
      <span className={`font-medium ${item.amount.startsWith('+') ? 'text-emerald-600' : 'text-gray-900'}`}>
        {item.amount}
      </span>
    )
  },
  { 
    key: 'status', 
    header: 'Status',
    render: (item: any) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
        item.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
        item.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
        'bg-gray-100 text-gray-700'
      }`}>
        {item.status}
      </span>
    )
  },
  {
    key: 'actions',
    header: '',
    sortable: false,
    render: () => (
      <button className="text-gray-400 hover:text-primary transition-colors">
        <Eye className="w-4 h-4" />
      </button>
    )
  }
];

export function FinanceDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Balance" 
          value="$142,390" 
          change={5.4} 
          trend="up" 
          icon={<DollarSign />}
        />
        <MetricCard 
          title="Monthly Income" 
          value="$45,231" 
          change={12.5} 
          trend="up" 
          icon={<TrendingUp />}
        />
        <MetricCard 
          title="Monthly Expenses" 
          value="$28,492" 
          change={-2.4} 
          trend="down" 
          icon={<TrendingDown />}
        />
        <MetricCard 
          title="Net Profit Margin" 
          value="32.8%" 
          change={4.1} 
          trend="up" 
          icon={<LineChart />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="font-semibold text-gray-900 mb-6">Cash Flow Overview</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(val) => `$${val/1000}k`} />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(0,0,0,0.02)'}}
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}
                />
                <Bar dataKey="income" name="Income" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Transfer</h3>
            <div className="bg-gray-50/50 p-4 rounded-xl border border-black/[0.04]">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">CH</div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Checking Acct</div>
                      <div className="text-xs text-gray-500">**** 4920</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">SA</div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Savings Acct</div>
                      <div className="text-xs text-gray-500">**** 8831</div>
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input type="text" placeholder="0.00" className="w-full pl-7 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30" />
                  </div>
                </div>
                <button className="w-full mt-2 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium shadow-md transition-colors">
                  Transfer Funds
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      <DataTable 
        title="Recent Transactions" 
        columns={columns} 
        data={transactionsData} 
      />
    </div>
  );
}
