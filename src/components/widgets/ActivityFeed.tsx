import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { motion } from 'motion/react';
import { CircleCheckBig, MessageSquare, Upload, GitPullRequest } from 'lucide-react';

const activities = [
  { id: 1, type: 'commit', user: 'Alex', content: 'merged pull request #42', time: '10m ago', icon: GitPullRequest, color: 'text-primary' },
  { id: 2, type: 'comment', user: 'Sarah', content: 'commented on the Q3 roadmap', time: '1h ago', icon: MessageSquare, color: 'text-secondary' },
  { id: 3, type: 'upload', user: 'Mike', content: 'uploaded new brand assets', time: '3h ago', icon: Upload, color: 'text-primary' },
  { id: 4, type: 'task', user: 'Emma', content: 'completed task "Update billing"', time: '5h ago', icon: CircleCheckBig, color: 'text-success' },
];

export function ActivityFeed() {
  return (
    <GlassCard className="col-span-12 lg:col-span-4 p-6" delay={0.3}>
      <h3 className="text-black text-lg font-bold tracking-tight mb-6">Recent Activity</h3>
      
      <div className="flex flex-col gap-5 relative">
        <div className="absolute left-4 top-4 w-[1px] h-[calc(100%-2rem)] bg-black/[0.05]" />
        
        {activities.map((activity, i) => (
          <motion.div 
            key={activity.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="flex items-start gap-4 relative z-10 hover:bg-white/50 hover:shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] border border-transparent hover:border-black/[0.03] p-2 -mx-2 rounded-xl transition-all cursor-pointer group"
          >
            <div className="bg-white border border-black/[0.08] p-1.5 rounded-full shadow-sm mt-0.5 group-hover:shadow-[0_0_8px_rgba(14,165,233,0.15)] group-hover:border-primary/20 transition-all">
              <activity.icon className={`w-4 h-4 ${activity.color}`} />
            </div>
            <div>
              <p className="text-sm text-black/80 leading-snug">
                <span className="font-semibold text-black">{activity.user}</span> {activity.content}
              </p>
              <p className="text-xs text-black/40 mt-1 font-mono">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
