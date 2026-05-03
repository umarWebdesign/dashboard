import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Plug, Zap, Cable, Webhook, RefreshCcw, Lock, Box, Cpu, FileJson, Mail, CreditCard, MessageSquare, Plus, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const integrations = [
  { id: 1, name: 'Stripe', category: 'Payments', desc: 'Process payments and manage subscriptions.', icon: CreditCard, color: 'text-secondary', bg: 'bg-secondary/10', border: 'border-secondary/20', connected: true },
  { id: 2, name: 'Slack', category: 'Communication', desc: 'Send notifications to Slack channels.', icon: MessageSquare, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20', connected: true },
  { id: 3, name: 'SendGrid', category: 'Email', desc: 'Transactional email delivery API.', icon: Mail, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20', connected: false },
  { id: 4, name: 'AWS S3', category: 'Storage', desc: 'Store document uploads and assets.', icon: Box, color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/20', connected: false },
  { id: 5, name: 'OpenAI', category: 'Artificial Intelligence', desc: 'Power your AI assistant with GPT-4.', icon: Cpu, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', connected: true },
  { id: 6, name: 'Custom Webhooks', category: 'Developer', desc: 'Trigger external URLs on events.', icon: Webhook, color: 'text-black/80', bg: 'bg-black/[0.05]', border: 'border-black/10', connected: false },
];

export function Integrations() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <GlassCard className="p-6 md:col-span-2 bg-gradient-to-br from-primary/10 to-transparent relative overflow-hidden" delay={0.1}>
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-4">
                <Cable className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Connect Your Data</h3>
              <p className="text-black/50 text-sm max-w-md leading-relaxed mb-6">Integrate Nexus with your favorite tools to synchronize data, automate workflows, and keep your team aligned.</p>
              <div className="flex gap-4">
                 <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-black rounded-xl text-sm font-medium transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                   <Zap className="w-4 h-4" /> Browse App Directory
                 </button>
                 <button className="px-4 py-2 bg-black/[0.03] border border-black/[0.08] hover:bg-black/[0.05] text-black rounded-xl text-sm font-medium transition-all flex items-center gap-2">
                   <FileJson className="w-4 h-4" /> API Docs
                 </button>
              </div>
            </div>
            <div className="absolute -bottom-12 -right-12 text-black/5 pointer-events-none rotate-12">
               <Plug className="w-64 h-64" />
            </div>
         </GlassCard>

         <GlassCard className="p-6 flex flex-col justify-between" delay={0.2}>
            <div>
              <h4 className="text-sm font-medium text-black/50 uppercase tracking-wider mb-4">API Usage</h4>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-display font-semibold text-black">842K</span>
                <span className="text-sm text-black/50 mb-1">/ 1M calls</span>
              </div>
              <div className="h-2 w-full bg-black/[0.03] rounded-full overflow-hidden mb-2 relative">
                <div className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: '84.2%' }} />
              </div>
              <p className="text-xs text-black/40 font-mono">15% remaining this month</p>
            </div>
            <div className="pt-4 mt-4 border-t border-black/[0.08]">
               <button className="flex items-center justify-between w-full text-sm font-medium text-black/70 hover:text-black transition-colors">
                 <span>Manage API Keys</span>
                 <ChevronRight className="w-4 h-4" />
               </button>
            </div>
         </GlassCard>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-black">Installed Integrations</h2>
          <div className="flex gap-2">
            <select className="bg-black/[0.03] border border-black/[0.08] rounded-xl px-3 py-1.5 text-sm text-black/80 outline-none focus:ring-2 focus:ring-white/20">
              <option>All Categories</option>
              <option>Payments</option>
              <option>Communication</option>
              <option>Artificial Intelligence</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((app, i) => (
             <GlassCard key={app.id} className="p-6 flex flex-col h-full hover:bg-black/[0.03] transition-colors" delay={0.2 + i * 0.05} hover={false}>
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("w-12 h-12 rounded-xl border flex items-center justify-center", app.bg, app.border)}>
                     <app.icon className={cn("w-6 h-6", app.color)} />
                  </div>
                  {app.connected ? (
                     <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-md">
                       <CheckCircle2 className="w-3 h-3" /> Connected
                     </span>
                  ) : (
                     <span className="text-[10px] font-bold tracking-wider uppercase text-black/40 bg-black/[0.03] border border-black/[0.08] px-2.5 py-1 rounded-md">
                       Not Connected
                     </span>
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-black mb-1">{app.name}</h3>
                <p className="text-xs font-medium text-primary uppercase tracking-wider mb-2">{app.category}</p>
                <p className="text-sm text-black/50 mb-6 flex-1">{app.desc}</p>
                
                <div className="pt-4 mt-auto border-t border-black/[0.08]">
                   {app.connected ? (
                     <div className="flex gap-3">
                       <button className="flex-1 bg-black/[0.03] hover:bg-black/[0.05] border border-black/[0.08] text-black py-2 flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors">
                         <Lock className="w-4 h-4" /> Configure
                       </button>
                       <button className="px-3 bg-black/[0.03] hover:bg-black/[0.05] border border-black/[0.08] text-black/50 flex items-center justify-center rounded-lg transition-colors">
                         <RefreshCcw className="w-4 h-4" />
                       </button>
                     </div>
                   ) : (
                     <button className="w-full bg-white text-white hover:bg-white/90 py-2 flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors">
                       <Plus className="w-4 h-4" /> Connect
                     </button>
                   )}
                </div>
             </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
