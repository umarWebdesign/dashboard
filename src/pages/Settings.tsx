import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { User, Bell, Shield, CreditCard, Paintbrush, MonitorSmartphone, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export function Settings() {
  const [activeTab, setActiveTab] = useState('Profile');

  const tabs = [
    { id: 'Profile', icon: User },
    { id: 'Notifications', icon: Bell },
    { id: 'Security', icon: Shield },
    { id: 'Billing', icon: CreditCard },
    { id: 'Appearance', icon: Paintbrush },
    { id: 'API Keys', icon: Key },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Settings Navigation */}
      <div className="w-full md:w-64 shrink-0 flex flex-col gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
              activeTab === tab.id
                ? "bg-black/[0.05] text-black shadow-sm border border-black/[0.04]"
                : "text-black/50 hover:text-black hover:bg-black/[0.03] transparent border border-transparent"
            )}
          >
            <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-primary" : "text-black/40")} />
            {tab.id}
          </button>
        ))}
      </div>

      {/* Settings Content */}
      <div className="flex-1 max-w-3xl">
        <AnimatePresence mode="wait">
          {activeTab === 'Profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <GlassCard className="p-8" delay={0}>
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary to-secondary p-0.5">
                    <div className="w-full h-full rounded-2xl border-2 border-white bg-black/10 flex items-center justify-center overflow-hidden">
                      <span className="text-2xl font-bold text-black">U</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-1">Umar Admin</h3>
                    <p className="text-black/50 text-sm mb-3">Admin • Workspace Owner</p>
                    <div className="flex gap-3">
                      <button className="px-3 py-1.5 bg-black/[0.05] hover:bg-black/10 border border-black/[0.08] rounded-lg text-xs font-medium text-black transition-colors">Change Photo</button>
                      <button className="px-3 py-1.5 text-black/50 hover:text-black/80 transition-colors text-xs font-medium">Remove</button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="text-xs font-medium text-black/70 mb-2 block uppercase tracking-wider">Full Name</label>
                    <input type="text" defaultValue="Umar Admin" className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs font-medium text-black/70 mb-2 block uppercase tracking-wider">Email Address</label>
                    <input type="email" defaultValue="umar.web4274@gmail.com" className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs font-medium text-black/70 mb-2 block uppercase tracking-wider">Role</label>
                    <input type="text" defaultValue="Workspace Owner" disabled className="w-full bg-black/10 border border-black/[0.08] rounded-xl px-4 py-2.5 text-sm text-black/40 cursor-not-allowed" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="text-xs font-medium text-black/70 mb-2 block uppercase tracking-wider">Bio</label>
                    <textarea rows={3} placeholder="A short description about yourself..." className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"></textarea>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-black/[0.08] flex justify-end gap-3">
                   <button className="px-5 py-2.5 rounded-xl font-medium text-sm transition-colors text-black/50 hover:text-black">Cancel</button>
                   <button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 text-white px-6 py-2.5 rounded-xl font-medium text-[13px] tracking-wide transition-all active:scale-95">Save Changes</button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {activeTab === 'Notifications' && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <GlassCard className="p-8" delay={0}>
                <h3 className="text-xl font-semibold text-black mb-2">Notification Preferences</h3>
                <p className="text-black/50 text-sm mb-8">Choose what updates you want to receive and where.</p>

                <div className="space-y-6">
                  {['Product updates', 'Security alerts', 'Weekly digest', 'New messages', 'Task assignments'].map((item, i) => (
                    <div key={item} className="flex items-start justify-between pb-6 border-b border-black/[0.04] last:border-0 last:pb-0">
                      <div>
                        <p className="text-black font-medium text-sm mb-1">{item}</p>
                        <p className="text-black/40 text-xs">Receive updates about {item.toLowerCase()}</p>
                      </div>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked={i !== 2} className="w-4 h-4 rounded border-black/10 bg-black/[0.03] text-primary focus:ring-primary/50 focus:ring-offset-0" />
                          <span className="text-xs text-black/50">Email</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked={i > 0} className="w-4 h-4 rounded border-black/10 bg-black/[0.03] text-primary focus:ring-primary/50 focus:ring-offset-0" />
                          <span className="text-xs text-black/50">Push</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="pt-8 mt-2 flex justify-end gap-3">
                   <button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 text-white px-6 py-2.5 rounded-xl font-medium text-[13px] tracking-wide transition-all active:scale-95">Update Preferences</button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {activeTab === 'Appearance' && (
            <motion.div
              key="appearance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <GlassCard className="p-8" delay={0}>
                <h3 className="text-xl font-semibold text-black mb-2">Interface Theme</h3>
                <p className="text-black/50 text-sm mb-8">Customize how Nexus looks on your device.</p>

                <div className="grid grid-cols-3 gap-4">
                  <button className="flex flex-col items-center gap-3">
                    <div className="w-full aspect-[4/3] rounded-xl border-2 border-white bg-black/[0.03] flex p-3 overflow-hidden shadow-lg">
                      <div className="w-1/3 h-full border-r border-slate-200">
                        <div className="w-8 h-2 bg-black/[0.05] rounded mb-2"></div>
                        <div className="w-full h-1.5 bg-black/[0.05] rounded/50 mb-1"></div>
                        <div className="w-full h-1.5 bg-black/[0.05] rounded/50"></div>
                      </div>
                      <div className="w-2/3 h-full pl-3">
                        <div className="w-2/3 h-12 bg-white rounded-lg shadow-sm border border-slate-200"></div>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-black flex gap-2 items-center"><div className="w-2 h-2 rounded-full bg-primary" /> Light</span>
                  </button>
                  <button className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
                    <div className="w-full aspect-[4/3] rounded-xl border border-black/[0.08] bg-black flex p-3 overflow-hidden">
                      <div className="w-1/3 h-full border-r border-black/[0.08]">
                        <div className="w-8 h-2 bg-black/10 rounded mb-2"></div>
                        <div className="w-full h-1.5 bg-black/[0.05] rounded/50 mb-1"></div>
                        <div className="w-full h-1.5 bg-black/[0.05] rounded/50"></div>
                      </div>
                      <div className="w-2/3 h-full pl-3">
                        <div className="w-2/3 h-12 bg-black/[0.03] rounded-lg border border-black/[0.08]"></div>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-black/70">Dark</span>
                  </button>
                  <button className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
                    <div className="w-full aspect-[4/3] rounded-xl border border-black/[0.08] bg-gradient-to-br from-slate-800 to-slate-900 flex p-3 overflow-hidden relative">
                       <MonitorSmartphone className="w-8 h-8 text-black/40 absolute inset-0 m-auto" />
                    </div>
                    <span className="text-sm font-medium text-black/70">System Preference</span>
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Render placeholder for other tabs */}
          {['Security', 'Billing', 'API Keys'].includes(activeTab) && (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
               <GlassCard className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]" delay={0}>
                 <div className="w-16 h-16 rounded-2xl bg-black/[0.03] border border-black/[0.08] flex items-center justify-center mb-6">
                   {activeTab === 'Security' && <Shield className="w-8 h-8 text-black/40" />}
                   {activeTab === 'Billing' && <CreditCard className="w-8 h-8 text-black/40" />}
                   {activeTab === 'API Keys' && <Key className="w-8 h-8 text-black/40" />}
                 </div>
                 <h3 className="text-xl font-semibold text-black mb-2">{activeTab} Settings</h3>
                 <p className="text-black/50 text-sm max-w-sm">Manage your {activeTab.toLowerCase()} preferences, view history, and configure specialized options.</p>
               </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

