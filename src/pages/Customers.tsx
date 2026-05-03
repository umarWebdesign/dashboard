import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { User, Mail, Calendar, ShieldCheck, MoreHorizontal, Search, Filter } from 'lucide-react';

const customers = [
  { id: 1, name: 'Alice Cooper', email: 'alice@example.com', status: 'Active', plan: 'Enterprise', mrr: '$1,200', joined: 'Oct 2, 2025' },
  { id: 2, name: 'Bob Singer', email: 'bob@example.com', status: 'Active', plan: 'Pro', mrr: '$450', joined: 'Oct 5, 2025' },
  { id: 3, name: 'Charlie Day', email: 'charlie@example.com', status: 'Churned', plan: 'Pro', mrr: '$0', joined: 'Nov 12, 2025' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', status: 'Active', plan: 'Enterprise', mrr: '$2,400', joined: 'Dec 1, 2025' },
  { id: 5, name: 'Evan Wells', email: 'evan@example.com', status: 'Trial', plan: 'Basic', mrr: '$0', joined: 'Jan 15, 2026' },
  { id: 6, name: 'Fiona Gallagher', email: 'fiona@example.com', status: 'Active', plan: 'Pro', mrr: '$450', joined: 'Feb 20, 2026' },
  { id: 7, name: 'George Bluth', email: 'george@example.com', status: 'Paused', plan: 'Basic', mrr: '$99', joined: 'Mar 10, 2026' },
];

export function Customers() {
  return (
    <div className="grid grid-cols-12 gap-6 items-start">
      <GlassCard className="col-span-12 p-0 flex flex-col" delay={0.1}>
        <div className="p-5 border-b border-black/[0.08] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(10,132,255,0.2)]">
              <User className="w-5 h-5"/>
            </div>
            <div>
              <h3 className="text-black font-semibold text-lg">Customer Directory</h3>
              <p className="text-xs text-black/50">{customers.length} total customers across all plans</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-black/40 absolute left-3 top-2.5" />
              <input type="text" placeholder="Search customers..." className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl pl-9 pr-4 py-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-primary/50" />
            </div>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-black/[0.03] border border-black/[0.08] rounded-xl text-sm font-medium hover:bg-black/[0.05] transition-colors text-black whitespace-nowrap">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="px-4 py-2 bg-white text-white rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors whitespace-nowrap">
              + New Customer
            </button>
          </div>
        </div>
        <div className="w-full overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="text-black/40 border-b border-black/[0.08] text-xs uppercase tracking-widest bg-black/[0.05]">
                <th className="py-4 px-6 font-semibold">User Details</th>
                <th className="py-4 px-6 font-semibold">Plan</th>
                <th className="py-4 px-6 font-semibold">Status</th>
                <th className="py-4 px-6 font-semibold text-right">MRR</th>
                <th className="py-4 px-6 font-semibold">Joined Date</th>
                <th className="py-4 px-6"></th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-b border-black/[0.04] hover:bg-black/[0.03] transition-colors group cursor-pointer">
                  <td className="py-3 px-6 text-black flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-black/[0.1] to-black/[0.03] flex items-center justify-center text-xs font-bold shrink-0">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                       <p className="font-semibold text-black/90">{c.name}</p>
                       <p className="text-xs text-black/40">{c.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-6 text-black/70">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className={`w-4 h-4 ${c.plan === 'Enterprise' ? 'text-secondary' : c.plan === 'Pro' ? 'text-primary' : 'text-black/40'}`} />
                      <span className="font-medium text-sm">{c.plan}</span>
                    </div>
                  </td>
                  <td className="py-3 px-6">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase flex w-fit ${
                      c.status === 'Active' ? 'bg-success/10 text-success border border-success/20' : 
                      c.status === 'Churned' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      c.status === 'Trial' ? 'bg-accent/10 text-accent border border-accent/20' :
                      'bg-black/[0.05] text-black/50 border border-black/[0.08]'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-right font-mono font-medium text-black/80">{c.mrr}</td>
                  <td className="py-3 px-6 text-black/50 font-mono text-xs">{c.joined}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="p-2 hover:bg-black/[0.05] rounded-lg text-black/40 transition-colors opacity-0 group-hover:opacity-100">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
