import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Book, LifeBuoy, FileText, ExternalLink, Mail, MessageCircle, PlayCircle, Search } from 'lucide-react';

export function Help() {
  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto w-full">
      
      {/* Hero Section */}
      <GlassCard className="p-10 text-center flex flex-col items-center bg-gradient-to-b from-white/[0.05] to-transparent relative overflow-hidden" delay={0.1}>
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
         
         <div className="w-16 h-16 bg-black/[0.03] border border-black/[0.08] rounded-2xl flex items-center justify-center mb-6 relative z-10 shadow-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-primary/20" />
            <LifeBuoy className="w-8 h-8 text-black relative z-10" />
         </div>
         
         
         <p className="text-black/50 text-sm max-w-md mb-8 relative z-10">Search our knowledge base or browse categories below to find answers to your questions.</p>
         
         <div className="w-full max-w-xl relative z-10">
            <Search className="w-5 h-5 text-black/40 absolute left-4 top-3.5" />
            <input 
              type="text" 
              placeholder="Search for articles, guides, or keywords..." 
              className="w-full bg-white border border-black/[0.08] rounded-xl pl-11 pr-4 py-3.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-xl"
            />
         </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Categories */}
         <GlassCard className="p-6 cursor-pointer hover:bg-black/[0.03] transition-colors group" delay={0.2} hover={false}>
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <Book className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-black font-semibold text-lg mb-2">Getting Started</h3>
            <p className="text-black/50 text-sm leading-relaxed">Everything you need to know to get up and running with Nexus today.</p>
         </GlassCard>
         
         <GlassCard className="p-6 cursor-pointer hover:bg-black/[0.03] transition-colors group" delay={0.3} hover={false}>
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <FileText className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-black font-semibold text-lg mb-2">Billing & Plans</h3>
            <p className="text-black/50 text-sm leading-relaxed">Manage your subscription, understand invoices, and upgrade your plan.</p>
         </GlassCard>
         
         <GlassCard className="p-6 cursor-pointer hover:bg-black/[0.03] transition-colors group" delay={0.4} hover={false}>
            <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <PlayCircle className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-black font-semibold text-lg mb-2">Video Tutorials</h3>
            <p className="text-black/50 text-sm leading-relaxed">Step-by-step video guides teaching advanced workflows and features.</p>
         </GlassCard>
      </div>

      {/* Support Contact */}
      <GlassCard className="p-8 mt-4 flex flex-col md:flex-row items-center justify-between gap-6" delay={0.5}>
         <div className="flex-1">
            <h2 className="text-xl font-semibold text-black mb-2">Can't find what you're looking for?</h2>
            <p className="text-black/50 text-sm max-w-lg mb-6">Our dedicated support team is available 24/7 to help you resolve any issues or answer specific questions.</p>
            <div className="flex flex-col sm:flex-row gap-4">
               <button className="bg-white text-white hover:bg-white/90 px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2">
                 <MessageCircle className="w-4 h-4" /> Live Chat
               </button>
               <button className="bg-black/[0.03] hover:bg-black/[0.05] border border-black/[0.08] text-black px-6 py-2.5 rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2">
                 <Mail className="w-4 h-4" /> Email Support
               </button>
            </div>
         </div>
         <div className="hidden md:flex flex-col gap-4 w-64 shrink-0">
            <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-4 flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-primary flex justify-center items-center text-black font-bold p-0.5">
                  <img src="https://i.pravatar.cc/100?img=1" className="w-full h-full rounded-full object-cover" alt="Support agent" />
               </div>
               <div>
                  <p className="text-xs font-medium text-black/50 uppercase tracking-widest mb-0.5">Reply time</p>
                  <p className="text-sm font-semibold text-black">Under 5 mins</p>
               </div>
            </div>
            <a href="#" className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-4 flex items-center justify-between hover:bg-black/[0.05] transition-colors group">
               <span className="text-sm font-medium text-black">System Status</span>
               <ExternalLink className="w-4 h-4 text-black/40 group-hover:text-black" />
            </a>
         </div>
      </GlassCard>
    </div>
  );
}
