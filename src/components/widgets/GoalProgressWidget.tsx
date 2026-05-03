import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { motion } from 'motion/react';
import { Target, TrendingUp } from 'lucide-react';

export function GoalProgressWidget() {
  return (
    <GlassCard className="col-span-12 lg:col-span-8 p-6 flex flex-col md:flex-row gap-8" delay={0.7}>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-primary" />
            <h3 className="text-black text-lg font-bold tracking-tight">Q3 Objective</h3>
          </div>
          <h2 className="text-xl font-display font-bold text-black mb-1">Hit $1M ARR Milestone</h2>
          <p className="text-xs text-black/50">Tracking towards annual enterprise goal</p>
        </div>

        <div className="mt-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-black font-medium">$845K</span>
            <span className="text-black/50">84.5%</span>
          </div>
          <div className="h-2 w-full bg-black/[0.03] rounded-full overflow-hidden border border-black/[0.08] relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '84.5%' }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
              className="h-full bg-gradient-to-r from-primary via-primary to-success rounded-full relative"
            >
              <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-black/[0.03]0 blur-[2px]" />
            </motion.div>
          </div>
          <p className="text-xs text-black/40 mt-3 font-mono">
            Requires 15% WoW growth for next 4 weeks
          </p>
        </div>
      </div>

      <div className="w-px bg-black/[0.05]" />

      <div className="flex-1">
        <h4 className="text-xs text-black/50 font-medium uppercase tracking-wider mb-4">Milestones</h4>
        
        <div className="space-y-4 relative">
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-black/[0.05]" />
          
          <div className="flex gap-4 relative z-10">
            <div className="w-5 h-5 rounded-full bg-success/20 border border-success flex items-center justify-center shrink-0 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-black">Scale Infrastructure</p>
              <p className="text-xs text-success mt-0.5 font-mono">COMPLETED</p>
            </div>
          </div>
          
          <div className="flex gap-4 relative z-10">
            <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary flex items-center justify-center shrink-0 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(10,132,255,0.8)] animate-pulse" />
            </div>
            <div>
              <p className="text-sm font-medium text-black">Acquire 10 Ent. Logos</p>
              <p className="text-xs text-primary mt-0.5 font-mono flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> IN PROGRESS (8/10)
              </p>
            </div>
          </div>
          
          <div className="flex gap-4 relative z-10 opacity-40">
            <div className="w-5 h-5 rounded-full bg-black border border-black/20 flex items-center justify-center shrink-0 mt-0.5">
            </div>
            <div>
              <p className="text-sm font-medium text-black">Launch SOC2 Compliance</p>
              <p className="text-xs text-black mt-0.5 font-mono">PENDING</p>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
