import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  data?: any[];
  icon?: React.ReactNode;
  delay?: number;
}

export function MetricCard({ title, value, change, trend, data, icon, delay = 0 }: MetricCardProps) {
  const isPositive = change >= 0;
  
  return (
    <GlassCard className="p-5 flex flex-col gap-1 relative overflow-hidden h-40" delay={delay}>
      {/* Subtle organic shapes for very premium visual aesthetic */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50/50 rounded-full blur-xl translate-x-10 -translate-y-10"></div>
      
      <div className="flex justify-between items-start z-10 w-full">
        <span className="text-gray-900 font-bold tracking-tight text-[15px] max-w-[70%] leading-tight">{title}</span>
        <button className="w-6 h-6 shrink-0 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors bg-white">
          <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
        </button>
      </div>

      <div className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 z-10">{value}</div>
      
      <div className="flex items-center gap-2 mt-auto pt-4 z-10 w-full">
        {trend !== 'neutral' ? (
          <div className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${
            isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
          }`}>
            {isPositive ? '↗' : '↘'}
          </div>
        ) : (
          <div className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold bg-gray-50 text-gray-500">
            -
          </div>
        )}
        <span className="text-[11px] text-gray-500 font-medium">
          {Math.abs(change)}% from last month
        </span>
      </div>

      {data && (
        <div className="absolute bottom-6 right-0 w-[50%] h-12 opacity-60 pointer-events-none">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={isPositive ? '#10B981' : '#F43F5E'} 
                fill={isPositive ? '#10B981' : '#F43F5E'} 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
