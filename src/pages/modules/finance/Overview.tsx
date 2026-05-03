import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { MetricCard } from '../../../components/ui/MetricCard';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Activity } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';

const incomeData = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Feb', income: 3000, expense: 1398 },
  { name: 'Mar', income: 5000, expense: 3800 },
  { name: 'Apr', income: 4500, expense: 3908 },
  { name: 'May', income: 6000, expense: 4800 },
  { name: 'Jun', income: 5500, expense: 3800 },
  { name: 'Jul', income: 7000, expense: 4300 },
];

export function Overview() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div></div>
        <select className="px-4 py-2 border border-gray-200 bg-white rounded-xl text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
          <option>This Year</option>
          <option>Last Year</option>
          <option>This Quarter</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Balance" value="$142,500" change={12.5} icon={<DollarSign />} trend="up" />
        <MetricCard title="Monthly Income" value="$45,200" change={4.2} icon={<TrendingUp />} trend="up" />
        <MetricCard title="Monthly Expense" value="$18,400" change={-1.4} icon={<TrendingDown />} trend="down" />
        <MetricCard title="Net Profit Margin" value="28.4%" change={2.1} icon={<Activity />} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6 col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold text-gray-800">Income vs Expenses</h3>
              <p className="text-xs text-gray-500">Monthly financial comparison</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-primary"/><span className="text-xs text-gray-600">Income</span></div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-400"/><span className="text-xs text-gray-600">Expense</span></div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dx={-10} tickFormatter={(v)=> `$${v / 1000}k`}/>
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="income" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="expense" fill="#fb7185" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800">Quick Transfers</h3>
            <p className="text-xs text-gray-500">Send money to saved accounts</p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {['Sarah', 'Mike', 'Google Cloud', 'AWS', 'Design Team'].map((name, i) => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center font-bold text-gray-700 bg-gray-50 cursor-pointer hover:border-primary hover:text-primary transition-colors">
                  {name.charAt(0)}
                </div>
                <span className="text-xs font-medium text-gray-600 truncate w-14 text-center">{name}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-4">
             <div className="relative">
               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
               <input type="number" placeholder="0.00" className="w-full pl-8 pr-4 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20" />
             </div>
             <button className="w-full py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 shadow-sm transition-all flex justify-center items-center gap-2">
               Send Money
             </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
