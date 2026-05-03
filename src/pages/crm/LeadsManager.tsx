import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../components/ui/GlassCard';

export function LeadsManager() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-6"
    >
      <GlassCard className="p-8">
        <h2 className="text-xl font-bold mb-4">LeadsManager</h2>
        <p className="text-black/60">This module is part of the expanded premium ecosystem. Work in progress.</p>
      </GlassCard>
    </motion.div>
  );
}
