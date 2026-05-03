import React from 'react';
import { motion } from 'motion/react';

export function AuroraBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-white overflow-hidden">
      <div className="noise-overlay" />
      <div className="relative z-10 flex min-h-screen">
        {children}
      </div>
    </div>
  );
}
