import React, { useState } from 'react';
import { AuroraBackground } from './components/ui/AuroraBackground';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Overview } from './pages/Overview';
import { Analytics } from './pages/Analytics';
import { Customers } from './pages/Customers';
import { Goals } from './pages/Goals';
import { Calendar } from './pages/Calendar';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { Tasks } from './pages/Tasks';
import { Invoices } from './pages/Invoices';
import { Messages } from './pages/Messages';
import { Integrations } from './pages/Integrations';
import { Team } from './pages/Team';
import { Help } from './pages/Help';
import { motion, AnimatePresence } from 'motion/react';

export function Dashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview': return <Overview />;
      case 'Analytics': return <Analytics />;
      case 'Customers': return <Customers />;
      case 'Messages': return <Messages />;
      case 'Tasks': return <Tasks />;
      case 'Goals': return <Goals />;
      case 'Calendar': return <Calendar />;
      case 'Invoices': return <Invoices />;
      case 'Reports': return <Reports />;
      case 'Integrations': return <Integrations />;
      case 'Team': return <Team />;
      case 'Settings': return <Settings />;
      case 'Help': return <Help />;
      default: return <Overview />;
    }
  };

  const pageDescriptions: Record<string, string> = {
    'Overview': "Here is what's happening with your projects today.",
    'Analytics': "Deep dive into your revenue and user metrics.",
    'Customers': "Manage your client database and subscriptions.",
    'Messages': "Communicate with your team and active clients.",
    'Tasks': "Track your daily to-dos and agile sprints.",
    'Goals': "Track ongoing objectives and milestones.",
    'Calendar': "Review your schedule and upcoming meetings.",
    'Invoices': "Manage billing, receipts, and recurring invoices.",
    'Reports': "Download automated insights and performance documents.",
    'Integrations': "Connect third-party apps and webhooks.",
    'Team': "Manage user roles, permissions, and groups.",
    'Settings': "Manage your account preferences and access.",
    'Help': "Read documentation or contact support."
  };

  return (
    <AuroraBackground>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col min-w-0 h-[100dvh] overflow-y-auto overflow-x-hidden relative">
        <Navbar />
        
        <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full pb-20 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab + "-header"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-display font-bold tracking-tighter text-black mb-2">
                {activeTab === 'Overview' ? 'Welcome back, Umar Admin' : activeTab}
              </h1>
              <p className="text-black/60 text-[15px] font-medium tracking-tight">
                {pageDescriptions[activeTab]}
              </p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + "-content"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </AuroraBackground>
  );
}
