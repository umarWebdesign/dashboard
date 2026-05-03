import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { motion } from 'motion/react';
import { Server, Cpu } from 'lucide-react';

export function ServerStatus() {
  return (
    <GlassCard className="col-span-12 lg:col-span-4 p-6" delay={0.4}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-black text-lg font-bold tracking-tight">System Status</h3>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <span className="text-xs text-black/50 font-mono">ALL SYSTEMS NOMINAL</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* CPU Usage */}
        <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2 text-sm text-black/70">
              <Cpu className="w-4 h-4" />
              <span>CPU Usage</span>
            </div>
            <span className="font-mono text-xs text-black">42%</span>
          </div>
          <div className="h-1.5 w-full bg-black/[0.05] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '42%' }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary to-primary rounded-full"
            />
          </div>
        </div>

        {/* Memory Usage */}
        <div className="bg-black/[0.03] border border-black/[0.08] rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2 text-sm text-black/70">
              <Server className="w-4 h-4" />
              <span>Memory</span>
            </div>
            <span className="font-mono text-xs text-black">4.2 / 8 GB</span>
          </div>
          <div className="h-1.5 w-full bg-black/[0.05] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '52%' }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-secondary to-primary rounded-full"
            />
          </div>
        </div>

        {/* Network Load */}
        <div className="mt-2 flex items-center gap-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-[1px] bg-primary/90"
              initial={{ height: 4 }}
              animate={{ height: Math.max(4, Math.random() * 24) }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: i * 0.05,
              }}
            />
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
