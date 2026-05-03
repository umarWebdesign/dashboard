import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Users, Mail, Shield, ShieldCheck, MoreVertical, Search, Filter, Plus, Crown, UserPlus, Key } from 'lucide-react';

const teamMembers = [
  { id: 1, name: 'Umar Admin', email: 'umar.web4274@gmail.com', role: 'Owner', status: 'Active', mfa: true, lastActive: 'Just now' },
  { id: 2, name: 'Sarah Connor', email: 'sarah@example.com', role: 'Admin', status: 'Active', mfa: true, lastActive: '2h ago' },
  { id: 3, name: 'Mike Ross', email: 'mike@example.com', role: 'Editor', status: 'Active', mfa: false, lastActive: 'Yesterday' },
  { id: 4, name: 'Alice Cooper', email: 'alice@example.com', role: 'Viewer', status: 'Active', mfa: true, lastActive: '3 days ago' },
  { id: 5, name: 'John Doe', email: 'john.doe@example.com', role: 'Editor', status: 'Pending', mfa: false, lastActive: 'Never' },
];

export function Team() {
  return (
    <div className="flex flex-col gap-8">
      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <GlassCard className="p-6" delay={0.1}>
            <div className="flex justify-between items-start mb-4">
               <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                 <Users className="w-5 h-5" />
               </div>
               <span className="text-xs bg-black/[0.03] border border-black/[0.08] px-2 py-1 rounded uppercase tracking-wider text-black/50 font-medium">Seats</span>
            </div>
            <div className="flex items-end gap-2">
               <span className="text-3xl font-display font-semibold text-black">4</span>
               <span className="text-black/50 text-sm mb-1">/ 10 filled</span>
            </div>
         </GlassCard>
         <GlassCard className="p-6" delay={0.2}>
            <div className="flex justify-between items-start mb-4">
               <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                 <Shield className="w-5 h-5" />
               </div>
               <span className="text-xs bg-black/[0.03] border border-black/[0.08] px-2 py-1 rounded uppercase tracking-wider text-black/50 font-medium">Security</span>
            </div>
            <div className="flex items-end gap-2">
               <span className="text-3xl font-display font-semibold text-black">75%</span>
               <span className="text-black/50 text-sm mb-1">MFA Adoption</span>
            </div>
         </GlassCard>
         <GlassCard className="p-6 flex flex-col justify-center items-center text-center cursor-pointer border border-dashed border-black/10 hover:bg-black/[0.03] transition-colors gap-3 group" delay={0.3}>
            <div className="w-12 h-12 rounded-full bg-white text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
               <UserPlus className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-black">Invite Member</p>
         </GlassCard>
      </div>

      <GlassCard className="p-0 overflow-hidden" delay={0.4}>
         <div className="p-5 border-b border-black/[0.08] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-lg font-semibold text-black">Team Members</h3>
            <div className="flex gap-2 w-full sm:w-auto">
               <div className="relative flex-1 sm:w-64">
                 <Search className="w-4 h-4 text-black/40 absolute left-3 top-2.5" />
                 <input type="text" placeholder="Search team..." className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl pl-9 pr-4 py-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-primary/50" />
               </div>
               <button className="px-3 py-2 bg-black/[0.03] border border-black/[0.08] rounded-xl text-sm font-medium hover:bg-black/[0.05] transition-colors text-black whitespace-nowrap">
                 <Filter className="w-4 h-4" />
               </button>
            </div>
         </div>
         
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
               <thead>
                  <tr className="text-black/40 border-b border-black/[0.08] text-xs uppercase tracking-wider bg-black/[0.03]">
                     <th className="py-4 px-6 font-medium">User</th>
                     <th className="py-4 px-6 font-medium">Role</th>
                     <th className="py-4 px-6 font-medium">Security</th>
                     <th className="py-4 px-6 font-medium">Last Active</th>
                     <th className="py-4 px-6 font-medium text-center">Actions</th>
                  </tr>
               </thead>
               <tbody>
                  {teamMembers.map((member) => (
                     <tr key={member.id} className="border-b border-black/[0.04] hover:bg-black/[0.03] transition-colors group">
                        <td className="py-3 px-6 flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-black/[0.1] to-black/[0.03] flex items-center justify-center font-bold text-black relative">
                              {member.name.charAt(0)}
                              {member.status === 'Active' && <div className="absolute bottom-0 right-0 w-3 h-3 bg-success border-2 border-background rounded-full" />}
                           </div>
                           <div>
                              <p className="font-semibold text-black flex items-center gap-2">
                                 {member.name}
                                 {member.status === 'Pending' && <span className="text-[10px] bg-accent/10 text-accent px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">Pending Invite</span>}
                              </p>
                              <p className="text-xs text-black/50">{member.email}</p>
                           </div>
                        </td>
                        <td className="py-3 px-6">
                           <div className="flex items-center gap-2">
                              {member.role === 'Owner' && <Crown className="w-4 h-4 text-accent" />}
                              {member.role === 'Admin' && <ShieldCheck className="w-4 h-4 text-secondary" />}
                              <span className="text-black/80 font-medium">{member.role}</span>
                           </div>
                        </td>
                        <td className="py-3 px-6">
                           {member.mfa ? (
                              <div className="flex items-center gap-1.5 text-success text-xs font-medium">
                                 <Key className="w-3.5 h-3.5" /> MFA Enabled
                              </div>
                           ) : (
                              <div className="flex items-center gap-1.5 text-black/40 text-xs font-medium">
                                 <Key className="w-3.5 h-3.5" /> No MFA
                              </div>
                           )}
                        </td>
                        <td className="py-3 px-6 text-black/50 text-xs font-mono">{member.lastActive}</td>
                        <td className="py-3 px-6 text-right">
                           <button className="p-2 hover:bg-black/[0.05] rounded-lg text-black/40 hover:text-black transition-colors opacity-0 group-hover:opacity-100">
                             <MoreVertical className="w-4 h-4" />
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
