import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  delay = 0,
  hover = true,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        hover
          ? {
              y: -4,
              scale: 1.01,
              transition: { duration: 0.2, ease: 'easeOut' },
            }
          : undefined
      }
      className={cn(
        'glass-panel rounded-2xl relative overflow-hidden group',
        className
      )}
      {...props}
    >
      {hover && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-black/[0.02] transition-colors duration-300 group-hover:border-black/[0.1] z-50" />
      )}
      {children}
    </motion.div>
  );
}

