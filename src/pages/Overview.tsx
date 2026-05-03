import React from 'react';
import { StatCards } from '../components/widgets/StatCards';
import { RevenueChart } from '../components/widgets/RevenueChart';
import { AiAssistantPanel } from '../components/widgets/AiAssistantPanel';
import { ActivityFeed } from '../components/widgets/ActivityFeed';
import { ServerStatus } from '../components/widgets/ServerStatus';
import { UserGrowthChart } from '../components/widgets/UserGrowthChart';
import { CalendarWidget } from '../components/widgets/CalendarWidget';
import { GoalProgressWidget } from '../components/widgets/GoalProgressWidget';

export function Overview() {
  return (
    <div className="grid grid-cols-12 gap-6 relative">
      <StatCards />
      <RevenueChart />
      <AiAssistantPanel />
      <UserGrowthChart />
      <ActivityFeed />
      <ServerStatus />
      <GoalProgressWidget />
      <CalendarWidget />
    </div>
  );
}
