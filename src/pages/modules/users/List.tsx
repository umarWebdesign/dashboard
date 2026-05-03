import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { DataTable } from '../../../components/ui/DataTable';
import { Users, UserPlus, Filter, Shield, MoreHorizontal, Mail } from 'lucide-react';

const usersData = [
  { id: 'USR-001', name: 'Alice Cooper', email: 'alice@example.com', role: 'Admin', department: 'Engineering', status: 'Active', lastActive: '2 mins ago' },
  { id: 'USR-002', name: 'Bob Smith', email: 'bob.smith@example.com', role: 'Editor', department: 'Marketing', status: 'Active', lastActive: '1 hr ago' },
  { id: 'USR-003', name: 'Charlie Davis', email: 'charlie@example.com', role: 'Viewer', department: 'Sales', status: 'Offline', lastActive: '2 days ago' },
  { id: 'USR-004', name: 'Diana Prince', email: 'diana.p@example.com', role: 'Manager', department: 'Support', status: 'Active', lastActive: '5 mins ago' },
  { id: 'USR-005', name: 'Eve Adams', email: 'eve.adams@example.com', role: 'Editor', department: 'Engineering', status: 'Active', lastActive: '10 mins ago' },
  { id: 'USR-006', name: 'Frank Wright', email: 'frank.w@example.com', role: 'Viewer', department: 'Finance', status: 'Suspended', lastActive: '1 month ago' },
];

const columns = [
  { 
    key: 'name', 
    header: 'User',
    render: (item: any) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary/20 to-primary/10 text-primary flex items-center justify-center font-bold text-xs">
          {item.name.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <div className="flex flex-col">
          <span className="font-medium">{item.name}</span>
          <span className="text-xs text-gray-500">{item.email}</span>
        </div>
      </div>
    )
  },
  { 
    key: 'role', 
    header: 'Role',
    render: (item: any) => (
      <div className="flex items-center gap-1.5">
        {item.role === 'Admin' && <Shield className="w-3.5 h-3.5 text-rose-500" />}
        <span className={`text-sm ${item.role === 'Admin' ? 'font-medium text-rose-700' : 'text-gray-600'}`}>{item.role}</span>
      </div>
    )
  },
  { key: 'department', header: 'Department' },
  { 
    key: 'status', 
    header: 'Status',
    render: (item: any) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
        item.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
        item.status === 'Offline' ? 'bg-gray-100 text-gray-600' :
        'bg-rose-100 text-rose-700'
      }`}>
        {item.status}
      </span>
    )
  },
  { key: 'lastActive', header: 'Last Active' },
  {
    key: 'actions',
    header: '',
    render: () => (
      <div className="flex items-center gap-2 justify-end">
        <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"><Mail className="w-4 h-4" /></button>
        <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
      </div>
    )
  }
];

export function List() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="p-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl hover:bg-white transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <div className="relative">
            <input type="text" placeholder="Search users by name, email..." className="pl-9 pr-4 py-2 border border-gray-200 bg-white/60 rounded-xl text-sm w-72 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30" />
            <Users className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
        
        <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all flex items-center gap-2">
          <UserPlus className="w-4 h-4" /> Invite User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
         <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div></div>
        </GlassCard>
        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Shield className="w-6 h-6" />
          </div>
          <div></div>
        </GlassCard>
        <GlassCard className="p-5 flex items-center gap-4">
           <div className="p-3 bg-gray-100 text-gray-600 rounded-xl">
             <div className="w-6 h-6 flex items-center justify-center font-bold">2F</div>
           </div>
           <div></div>
        </GlassCard>
      </div>

      <DataTable 
        title="Directory" 
        columns={columns} 
        data={usersData} 
      />
    </div>
  );
}
