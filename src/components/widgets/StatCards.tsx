import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Users, CreditCard, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
  {
    name: "Total Users",
    value: "10,245",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "from-primary/20 to-primary/0",
    iconColor: "text-primary"
  },
  {
    name: "Active Subscriptions",
    value: "3,892",
    change: "+5.2%",
    trend: "up",
    icon: CreditCard,
    color: "from-secondary/20 to-secondary/0",
    iconColor: "text-secondary"
  },
  {
    name: "Bounce Rate",
    value: "22.4%",
    change: "-1.1%",
    trend: "down", // a down trend in bounce rate is good
    icon: Activity,
    color: "from-primary/20 to-primary/0",
    iconColor: "text-primary"
  }
];

export function StatCards() {
  return (
    <>
      {stats.map((stat, i) => (
        <GlassCard key={stat.name} className="col-span-12 md:col-span-4 p-5 relative" delay={0.1 * i}>
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${stat.color} rounded-bl-full pointer-events-none blur-2xl`} />
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2.5 rounded-xl bg-black/[0.03] border border-black/[0.08] ${stat.iconColor}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${stat.trend === 'up' ? 'text-success bg-success/10' : 'text-accent bg-accent/10'}`}>
              {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
              {stat.change}
            </div>
          </div>
          <div>
            <h4 className="text-black/60 text-[13px] font-semibold uppercase tracking-wider mb-2">{stat.name}</h4>
            <div className="font-display text-4xl font-bold tracking-tighter">{stat.value}</div>
          </div>
        </GlassCard>
      ))}
    </>
  );
}
