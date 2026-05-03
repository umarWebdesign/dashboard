import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { ArrowUpRight, ArrowDownRight, Download, Filter } from 'lucide-react';

const trxData = [
  { id: 'TRX-9921', date: '2023-10-14', description: 'Stripe Payout', amount: '+$4,250.00', type: 'Credit', status: 'Completed' },
  { id: 'TRX-9922', date: '2023-10-13', description: 'AWS Hosting', amount: '-$340.50', type: 'Debit', status: 'Completed' },
  { id: 'TRX-9923', date: '2023-10-12', description: 'Client Retainer - Acme Corp', amount: '+$2,000.00', type: 'Credit', status: 'Completed' },
  { id: 'TRX-9924', date: '2023-10-11', description: 'Office Supplies', amount: '-$125.00', type: 'Debit', status: 'Pending' },
  { id: 'TRX-9925', date: '2023-10-10', description: 'Software Subscriptions (Adobe)', amount: '-$54.99', type: 'Debit', status: 'Completed' },
];

const columns = [
  { key: 'date', header: 'Date', render: (item: any) => <span className="text-gray-500 font-mono text-sm">{item.date}</span> },
  { key: 'description', header: 'Description', render: (item: any) => <span className="font-medium text-gray-900">{item.description}</span> },
  { key: 'amount', header: 'Amount', render: (item: any) => (
    <span className={`font-medium ${item.type === 'Credit' ? 'text-emerald-600' : 'text-gray-900'}`}>{item.amount}</span>
  )},
  { key: 'type', header: 'Type', render: (item: any) => (
    <div className="flex items-center gap-1.5">
      {item.type === 'Credit' ? <ArrowDownRight className="w-4 h-4 text-emerald-500" /> : <ArrowUpRight className="w-4 h-4 text-rose-500" />}
      <span className="text-sm text-gray-600">{item.type}</span>
    </div>
  )},
  { key: 'status', header: 'Status', render: (item: any) => (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
      item.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
    }`}>{item.status}</span>
  )}
];

export function Transactions() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div></div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>
      
      <GlassCard className="p-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-gray-500">Current Balance</p>
          <h3 className="text-4xl font-bold tracking-tight text-gray-900">$42,500.00</h3>
        </div>
      </GlassCard>

      <DataTable title="Recent Activity" columns={columns} data={trxData} />
    </div>
  );
}
