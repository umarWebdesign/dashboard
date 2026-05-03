import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Download, MoreVertical, FileText } from 'lucide-react';

const invoices = [
  { id: 'INV-2026-001', client: 'Acme Corp', amount: '$4,500.00', status: 'Paid', date: 'Oct 12, 2026' },
  { id: 'INV-2026-002', client: 'Stark Industries', amount: '$12,000.00', status: 'Pending', date: 'Oct 18, 2026' },
  { id: 'INV-2026-003', client: 'Wayne Enterprises', amount: '$8,250.00', status: 'Overdue', date: 'Sep 25, 2026' },
  { id: 'INV-2026-004', client: 'Cyberdyne Systems', amount: '$3,100.00', status: 'Paid', date: 'Oct 05, 2026' },
  { id: 'INV-2026-005', client: 'Massive Dynamic', amount: '$15,400.00', status: 'Draft', date: 'Oct 22, 2026' },
];

export function Invoices() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
         <GlassCard className="p-5" delay={0.1}>
            <p className="text-xs text-black/50 uppercase tracking-widest font-medium mb-1">Total Outstanding</p>
            
         </GlassCard>
         <GlassCard className="p-5" delay={0.2}>
            <p className="text-xs text-black/50 uppercase tracking-widest font-medium mb-1">Total Paid (This Month)</p>
            
         </GlassCard>
         <GlassCard className="p-5 flex flex-col justify-center gap-3 items-center text-center cursor-pointer hover:bg-black/[0.03] transition-colors border border-dashed border-black/[0.08]" delay={0.3} hover={true}>
            <div className="w-8 h-8 rounded-full bg-white text-white flex items-center justify-center font-bold text-lg">+</div>
            <p className="text-sm font-medium text-black/70">Create Invoice</p>
         </GlassCard>
      </div>

      <GlassCard className="col-span-12 p-0 overflow-hidden" delay={0.4}>
        <div className="p-5 border-b border-black/[0.08]">
          <h3 className="text-lg font-semibold text-black">Recent Invoices</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="text-black/40 border-b border-black/[0.08] text-xs uppercase tracking-wider bg-black/[0.03]">
                <th className="py-3 px-6 font-medium">Invoice ID</th>
                <th className="py-3 px-6 font-medium">Client</th>
                <th className="py-3 px-6 font-medium text-right">Amount</th>
                <th className="py-3 px-6 font-medium">Status</th>
                <th className="py-3 px-6 font-medium">Date Issued</th>
                <th className="py-3 px-6 font-medium text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-black/[0.04] hover:bg-black/[0.03] transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                       <FileText className="w-4 h-4 text-black/40" />
                       <span className="font-mono text-xs text-black/80">{inv.id}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-black">{inv.client}</td>
                  <td className="py-4 px-6 text-right font-mono font-semibold text-black/90">{inv.amount}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase ${
                      inv.status === 'Paid' ? 'bg-success/10 text-success border border-success/20' :
                      inv.status === 'Pending' ? 'bg-accent/10 text-accent border border-accent/20' :
                      inv.status === 'Overdue' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      'bg-black/[0.03] text-black/50 border border-black/[0.08]'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-black/50 font-mono text-xs">{inv.date}</td>
                  <td className="py-4 px-6">
                    <div className="flex justify-center gap-2">
                      <button className="p-1.5 hover:bg-black/[0.05] rounded-md text-black/50 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-black/[0.05] rounded-md text-black/50 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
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
