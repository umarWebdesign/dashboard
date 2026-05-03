import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { Users, UserPlus, PhoneCall, Mail, Star, Filter } from 'lucide-react';

const leadsData = [
  { id: 'LD-001', name: 'Acme Corp', contact: 'Sarah Jenkins', email: 'sarah@acmecorp.com', value: '$45,000', status: 'Hot', lastContact: '2 hours ago' },
  { id: 'LD-002', name: 'Globex Inc', contact: 'Michael Chang', email: 'm.chang@globex.io', value: '$12,500', status: 'Warm', lastContact: '1 day ago' },
  { id: 'LD-003', name: 'Initech', contact: 'Bill Lumbergh', email: 'bill@initech.net', value: '$8,200', status: 'Cold', lastContact: '2 weeks ago' },
  { id: 'LD-004', name: 'Soylent Corp', contact: 'John Doe', email: 'john@soylent.co', value: '$125,000', status: 'Hot', lastContact: 'Yesterday' },
  { id: 'LD-005', name: 'Massive Dynamic', contact: 'William Bell', email: 'w.bell@massive.dynamic', value: '$500,000', status: 'In Negotiation', lastContact: '4 hours ago' },
  { id: 'LD-006', name: 'Umbrella Corp', contact: 'Albert Wesker', email: 'awesker@umbrella.com', value: '$25,000', status: 'Cold', lastContact: '1 month ago' },
];

const columns = [
  { key: 'name', header: 'Company' },
  { 
    key: 'contact', 
    header: 'Primary Contact',
    render: (item: any) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
          {item.contact.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <div className="flex flex-col">
          <span className="font-medium">{item.contact}</span>
          <span className="text-xs text-gray-500">{item.email}</span>
        </div>
      </div>
    )
  },
  { key: 'value', header: 'Est. Value', sortable: true },
  { key: 'lastContact', header: 'Last Contact' },
  { 
    key: 'status', 
    header: 'Status',
    render: (item: any) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex-inline items-center gap-1.5 ${
        item.status === 'Hot' ? 'bg-rose-100 text-rose-700' :
        item.status === 'Warm' ? 'bg-amber-100 text-amber-700' :
        item.status === 'In Negotiation' ? 'bg-blue-100 text-blue-700' :
        'bg-gray-100 text-gray-700'
      }`}>
        {item.status}
      </span>
    )
  },
  {
    key: 'actions',
    header: '',
    render: () => (
      <div className="flex items-center gap-2 justify-end">
        <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"><Mail className="w-4 h-4" /></button>
        <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"><PhoneCall className="w-4 h-4" /></button>
      </div>
    )
  }
];

export function Leads() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="p-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl hover:bg-white transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <div className="relative">
            <input type="text" placeholder="Search leads..." className="pl-9 pr-4 py-2 border border-gray-200 bg-white/60 rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30" />
            <Users className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
        
        <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all flex items-center gap-2">
          <UserPlus className="w-4 h-4" /> Add Lead
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
        <GlassCard className="p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center text-gray-500">
            <p className="text-sm font-medium">Total Leads</p>
            <Users className="w-4 h-4" />
          </div>
          <p className="text-2xl font-bold text-gray-900">1,482</p>
          <p className="text-xs text-emerald-600 font-medium">+12% this month</p>
        </GlassCard>
        
        <GlassCard className="p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center text-gray-500">
            <p className="text-sm font-medium">Hot Leads</p>
            <Star className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">84</p>
          <p className="text-xs text-emerald-600 font-medium">+5% this month</p>
        </GlassCard>

        <GlassCard className="p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center text-gray-500">
            <p className="text-sm font-medium">Est. Value</p>
            <span className="text-sm font-bold">$</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">$2.4M</p>
          <p className="text-xs text-rose-600 font-medium">-2% this month</p>
        </GlassCard>

        <GlassCard className="p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center text-gray-500">
            <p className="text-sm font-medium">Conversion Rate</p>
            <span className="text-sm font-bold">%</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">18.4%</p>
          <p className="text-xs text-emerald-600 font-medium">+1.2% this month</p>
        </GlassCard>
      </div>

      <DataTable 
        title="Recent Leads" 
        columns={columns} 
        data={leadsData} 
      />
    </div>
  );
}
