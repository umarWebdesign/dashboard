import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface TabsProps {
  tabs: {
    id: string;
    label: string | React.ReactNode;
    content: React.ReactNode;
  }[];
  defaultActiveId?: string;
  className?: string;
}

export function Tabs({ tabs, defaultActiveId, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultActiveId || tabs[0].id);

  return (
    <div className={cn("flex flex-col w-full", className)}>
      <div className="flex space-x-1 border-b border-black/[0.04] px-1 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "relative px-4 py-2.5 text-sm font-medium transition-colors hover:text-black",
              activeTab === tab.id ? "text-primary" : "text-black/50"
            )}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="flex-1">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
}
