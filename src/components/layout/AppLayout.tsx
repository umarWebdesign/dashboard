import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AuroraBackground } from '../ui/AuroraBackground';
import { Sidebar } from '../Sidebar';
import { Navbar } from '../Navbar';
import { motion, AnimatePresence } from 'motion/react';

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const getPageInfo = (path: string) => {
    const parts = path.split('/').filter(Boolean);
    const lastPart = parts[parts.length - 1] || 'overview';
    const title = lastPart.charAt(0).toUpperCase() + lastPart.slice(1).replace('-', ' ');
    
    const descriptions: Record<string, string> = {
      'overview': "Here is what's happening with your projects today.",
      'analytics': "Deep dive into your revenue and user metrics.",
      'crm': "Manage your customer relationships and daily sales metrics.",
      'ecommerce': "Track store performance, pending orders, and inventory.",
      'finance': "Review revenue streams, cash flow, and financial health.",
      'projects': "Monitor team bandwidth, agile sprints, and project health.",
      'leads': "Track potential leads and manage outreach pipelines.",
      'pipeline': "Visualize deal stages, expected value, and win rates.",
      'customers': "Manage your client database and subscriptions.",
      'tasks': "Track your daily to-dos and agile sprints.",
      'products': "Manage your store inventory, pricing, and variants.",
      'orders': "Process customer orders and track fulfillment.",
      'invoices': "Manage billing, receipts, and recurring invoices.",
      'messages': "Communicate with your team and active clients.",
      'goals': "Track ongoing objectives and milestones.",
      'calendar': "Review your schedule and upcoming meetings.",
      'reports': "Download automated insights and performance documents.",
      'integrations': "Connect third-party apps and webhooks.",
      'team': "Manage user roles, permissions, and groups.",
      'settings': "Manage your account preferences and access.",
      'components': "Explore the reusable UI components library.",
      'help': "Read documentation or contact support."
    };

    return { 
      title: lastPart === 'overview' ? 'Welcome back, Umar Admin' : title, 
      description: descriptions[lastPart] || "Manage your dashboard and application settings." 
    };
  };

  const { title, description } = getPageInfo(location.pathname);

  return (
    <AuroraBackground>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col min-w-0 h-[100dvh] overflow-y-auto overflow-x-hidden relative">
        <Navbar />
        
        <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full pb-20 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div 
              key={location.pathname + "-header"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-display font-bold tracking-tighter text-black mb-2">
                {title}
              </h1>
              <p className="text-black/60 text-[15px] font-medium tracking-tight">
                {description}
              </p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname + "-content"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </AuroraBackground>
  );
}
