import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Sparkles, Command } from 'lucide-react';

export function AiAssistantPanel() {
  return (
    <GlassCard className="col-span-12 lg:col-span-4 p-6 flex flex-col relative overflow-hidden" delay={0.2}>
      {/* Animated gradient background purely for the AI card */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-secondary blur-[80px] opacity-30 rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary blur-[80px] opacity-30 rounded-full pointer-events-none" />

      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-secondary to-primary rounded-lg text-white shadow-lg shadow-primary/20">
          <Sparkles className="w-5 h-5" />
        </div>
        <h3 className="text-black text-lg font-bold tracking-tight">Nexus AI Insights</h3>
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <p className="text-sm text-black/70 leading-relaxed font-sans">
          I noticed a <span className="text-black font-medium">12.5% increase</span> in revenue this week. This correlates with the new dashboard rollout on Tuesday.
        </p>
        
        <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-3 flex items-start gap-3 mt-2 hover:bg-black/[0.05] transition-colors cursor-pointer">
          <div className="w-2 h-2 rounded-full bg-success mt-2" />
          <div>
            <p className="text-sm text-black font-medium mb-1">Server load optimal</p>
            <p className="text-xs text-black/50">CPU usage dropped by 14% after recent optimizations.</p>
          </div>
        </div>

        <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-3 flex items-start gap-3 hover:bg-black/[0.05] transition-colors cursor-pointer">
          <div className="w-2 h-2 rounded-full bg-accent mt-2" />
          <div>
            <p className="text-sm text-black font-medium mb-1">Unusual pattern detected</p>
            <p className="text-xs text-black/50">300 failed login attempts from a highly unusual location.</p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-black/[0.08] relative">
        <input 
          type="text" 
          placeholder="Ask AI a question..." 
          className="w-full bg-white border border-black/[0.08] rounded-xl py-3 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all placeholder:text-black/40"
        />
        <Command className="absolute right-3 top-[26px] w-4 h-4 text-black/40" />
      </div>
    </GlassCard>
  );
}
