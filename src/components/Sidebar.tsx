
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Target, Users, Zap, Calendar, Settings, FileText, Menu, ChevronLeft, ChevronDown, MessageSquare, CheckSquare, CreditCard, Plug, Briefcase, HelpCircle, BarChart3, PieChart, ShoppingCart, DollarSign, Package, Inbox, FolderKanban, Component, Plus, LayoutGrid, Tag, User, Star, Percent, Truck, Home, Filter, Clock, File, RefreshCw, TrendingDown, TrendingUp, History, Shield, Activity, Lock, UserPlus, Mail, PenTool, MessageCircle, Bell, List, Folder, Image, UploadCloud, Share2, Eye, Monitor, Palette, Code, Link2, LogIn, Unlock, Info, GitCommit, AlertTriangle, AlertCircle, Wrench
} from 'lucide-react';
import { cn } from '../lib/utils';

type NavItem = {
  name: string;
  path?: string;
  icon?: any;
  items?: NavItem[];
};

const navigation: NavItem[] = [
  {
    name: 'Dashboards',
    icon: LayoutDashboard,
    items: [
      { name: 'Overview', path: '/dashboards/overview' },
      { name: 'CRM', path: '/dashboards/crm' },
      { name: 'Ecommerce', path: '/dashboards/ecommerce' },
      { name: 'Finance', path: '/dashboards/finance' },
      { name: 'Projects', path: '/dashboards/projects' },
    ]
  },
  {
    name: 'Analytics',
    icon: Zap,
    items: [
      { name: 'Overview', path: '/modules/analytics/overview' },
      { name: 'Revenue', path: '/modules/analytics/revenue' },
      { name: 'Traffic', path: '/modules/analytics/traffic' },
      { name: 'Users', path: '/modules/analytics/users' },
      { name: 'Conversion', path: '/modules/analytics/conversion' },
      { name: 'Realtime', path: '/modules/analytics/realtime' },
      { name: 'Campaigns', path: '/modules/analytics/campaigns' },
      { name: 'Reports', path: '/modules/analytics/reports' },
    ]
  },
  {
    name: 'CRM',
    icon: Users,
    items: [
      { name: 'Leads List', path: '/modules/crm/leads' },
      { name: 'Lead Details', path: '/modules/crm/leaddetails' },
      { name: 'Contacts', path: '/modules/crm/contacts' },
      { name: 'Contact Profile', path: '/modules/crm/contactprofile' },
      { name: 'Companies', path: '/modules/crm/companies' },
      { name: 'Deal Pipeline', path: '/modules/crm/pipeline' },
      { name: 'Deal Details', path: '/modules/crm/dealdetails' },
      { name: 'Tasks', path: '/modules/crm/tasks' },
      { name: 'Activities', path: '/modules/crm/activities' },
      { name: 'Sales Reports', path: '/modules/crm/salesreports' },
    ]
  },
  {
    name: 'E commerce',
    icon: ShoppingCart,
    items: [
      {
        name: 'Admin',
        items: [
          { name: 'Add product', path: '/modules/ecommerce/addproduct' },
          { name: 'Products grid', path: '/modules/ecommerce/productsgrid' },
          { name: 'Products list', path: '/modules/ecommerce/productslist' },
          { name: 'Categories', path: '/modules/ecommerce/categories' },
          { name: 'Customers list', path: '/modules/ecommerce/customers' },
          { name: 'Customer details', path: '/modules/ecommerce/customerprofile' },
          { name: 'Orders list', path: '/modules/ecommerce/orders' },
          { name: 'Order details', path: '/modules/ecommerce/orderdetails' },
          { name: 'Reviews', path: '/modules/ecommerce/reviews' },
          { name: 'Discounts', path: '/modules/ecommerce/discounts' },
          { name: 'Invoices', path: '/modules/ecommerce/invoices' },
          { name: 'Shipping', path: '/modules/ecommerce/shipping' },
          { name: 'Payments', path: '/modules/ecommerce/payments' },
        ]
      },
      {
        name: 'Customer',
        items: [
          { name: 'Homepage', path: '/modules/ecommerce/homepage' },
          { name: 'Product details', path: '/modules/ecommerce/productdetails' },
          { name: 'Products filter', path: '/modules/ecommerce/productsfilter' },
          { name: 'Cart', path: '/modules/ecommerce/cart' },
          { name: 'Checkout', path: '/modules/ecommerce/checkout' },
        ]
      }
    ]
  },
  {
    name: 'Project Management',
    icon: FolderKanban,
    items: [
      { name: 'Overview', path: '/modules/projects/overview' },
      { name: 'Project Details', path: '/modules/projects/details' },
      { name: 'Tasks Board', path: '/modules/projects/tasks' },
      { name: 'Kanban Board', path: '/modules/projects/kanban' },
      { name: 'Calendar View', path: '/modules/projects/calendar' },
      { name: 'Timeline', path: '/modules/projects/timeline' },
      { name: 'Team', path: '/modules/projects/team' },
      { name: 'Files', path: '/modules/projects/files' },
      { name: 'Notes', path: '/modules/projects/notes' },
    ]
  },
  {
    name: 'Finance',
    icon: DollarSign,
    items: [
      { name: 'Overview', path: '/modules/finance/overview' },
      { name: 'Transactions', path: '/modules/finance/transactions' },
      { name: 'Expenses', path: '/modules/finance/expenses' },
      { name: 'Revenue Tracking', path: '/modules/finance/revenue' },
      { name: 'Budget Management', path: '/modules/finance/budget' },
      { name: 'Profit/Loss', path: '/modules/finance/profitloss' },
      { name: 'Payment History', path: '/modules/finance/paymenthistory' },
      { name: 'Billing', path: '/modules/finance/billing' },
    ]
  },
  {
    name: 'User Management',
    icon: Users,
    items: [
      { name: 'Users List', path: '/modules/users/list' },
      { name: 'User Profile', path: '/modules/users/profile' },
      { name: 'Add User', path: '/modules/users/add' },
      { name: 'Roles & Permissions', path: '/modules/users/roles' },
      { name: 'Teams', path: '/modules/users/teams' },
      { name: 'Activity Logs', path: '/modules/users/activity' },
      { name: 'Security Settings', path: '/modules/users/security' },
    ]
  },
  {
    name: 'Communication',
    icon: MessageSquare,
    items: [
      { name: 'Inbox', path: '/modules/communication/inbox' },
      { name: 'Email Detail', path: '/modules/communication/emaildetail' },
      { name: 'Compose Email', path: '/modules/communication/compose' },
      { name: 'Chat System', path: '/modules/communication/chat' },
      { name: 'Group Chat', path: '/modules/communication/groupchat' },
      { name: 'Notifications', path: '/modules/communication/notifications' },
      { name: 'Comments Feed', path: '/modules/communication/comments' },
    ]
  },
  {
    name: 'Calendar & Schedule',
    icon: Calendar,
    items: [
      { name: 'Full Calendar', path: '/modules/calendar/fullcalendar' },
      { name: 'Event Details', path: '/modules/calendar/eventdetails' },
      { name: 'Add Event', path: '/modules/calendar/addevent' },
      { name: 'Schedule Meeting', path: '/modules/calendar/schedule' },
      { name: 'Agenda View', path: '/modules/calendar/agenda' },
    ]
  },
  {
    name: 'Files & Media',
    icon: Folder,
    items: [
      { name: 'File Manager', path: '/modules/files/manager' },
      { name: 'Media Gallery', path: '/modules/files/gallery' },
      { name: 'Upload Manager', path: '/modules/files/upload' },
      { name: 'Shared Files', path: '/modules/files/shared' },
      { name: 'File Preview', path: '/modules/files/preview' },
    ]
  },
  {
    name: 'Settings',
    icon: Settings,
    items: [
      { name: 'General', path: '/modules/settings/general' },
      { name: 'Appearance', path: '/modules/settings/appearance' },
      { name: 'Theme', path: '/modules/settings/theme' },
      { name: 'Notifications', path: '/modules/settings/notifications' },
      { name: 'Billing', path: '/modules/settings/billing' },
      { name: 'Security', path: '/modules/settings/security' },
      { name: 'API', path: '/modules/settings/api' },
      { name: 'Integrations', path: '/modules/settings/integrations' },
      { name: 'Connected Apps', path: '/modules/settings/connectedapps' },
    ]
  },
  {
    name: 'Authentication',
    icon: Lock,
    items: [
      { name: 'Login', path: '/modules/auth/login' },
      { name: 'Register', path: '/modules/auth/register' },
      { name: 'Forgot Password', path: '/modules/auth/forgotpassword' },
      { name: 'Reset Password', path: '/modules/auth/resetpassword' },
      { name: 'Verify Email', path: '/modules/auth/verifyemail' },
      { name: 'Lock Screen', path: '/modules/auth/lockscreen' },
      { name: '2FA', path: '/modules/auth/twofactor' },
    ]
  },
  {
    name: 'Support & Docs',
    icon: HelpCircle,
    items: [
      { name: 'Help Center', path: '/modules/support/helpcenter' },
      { name: 'FAQ', path: '/modules/support/faq' },
      { name: 'Documentation', path: '/modules/support/documentation' },
      { name: 'Contact Support', path: '/modules/support/contact' },
      { name: 'Pricing', path: '/modules/support/pricing' },
      { name: 'Testimonials', path: '/modules/support/testimonials' },
      { name: 'Changelog', path: '/modules/support/changelog' },
    ]
  },
  {
    name: 'System UI Utilities',
    icon: Component,
    items: [
      { name: 'UI Components', path: '/system/components' },
      { name: 'NotFound (404)', path: '/modules/support/notfound' },
      { name: 'ServerError (500)', path: '/modules/support/servererror' },
      { name: 'Maintenance', path: '/modules/support/maintenance' },
    ]
  }
];

function NavItemComponent({ 
  item, 
  depth = 0, 
  currentPath,
  collapsed
}: { 
  item: NavItem; 
  depth?: number; 
  currentPath: string;
  collapsed: boolean;
}) {
  const [expanded, setExpanded] = useState(
    depth === 0 ? (item.name === 'E commerce' || item.name === 'Dashboards') : true
  );

  const hasChildren = item.items && item.items.length > 0;
  const isActive = item.path === currentPath;

  const handleToggle = () => {
    if (hasChildren) {
      setExpanded(!expanded);
    }
  };

  return (
    <div className="flex flex-col">
      {item.path && !hasChildren ? (
        <Link
          to={item.path}
          className={cn(
            "relative flex items-center gap-2.5 py-1.5 px-3 rounded-lg transition-colors group outline-none",
            isActive ? "text-primary font-medium bg-primary/5" : "text-gray-600 hover:text-gray-900 hover:bg-black/[0.02] font-normal"
          )}
          style={{ paddingLeft: depth === 0 ? "0.75rem" : `${depth * 1.2 + 0.75}rem` }}
        >
          {item.icon && <item.icon className="w-4 h-4 shrink-0 transition-colors" />}
          {!item.icon && depth > 0 && <span className="w-4" />}
          <span className={cn(
            "text-sm whitespace-nowrap transition-all",
            collapsed ? "opacity-0 w-0 hidden" : "opacity-100"
          )}>
            {item.name}
          </span>
        </Link>
      ) : (
        <button
          onClick={handleToggle}
          className={cn(
            "relative flex items-center justify-between py-1.5 px-3 rounded-lg transition-colors group outline-none text-gray-700 hover:bg-black/[0.02]",
            depth === 0 ? "font-medium" : "font-normal"
          )}
          style={{ paddingLeft: depth === 0 ? "0.75rem" : `${depth * 1.2 + 0.75}rem` }}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
             {item.icon ? (
               <item.icon className="w-4 h-4 shrink-0" />
             ) : (
               <ChevronDown className={cn(
                "w-3 h-3 shrink-0 transition-transform text-gray-400",
                expanded ? "rotate-0" : "-rotate-90"
               )} />
             )}
             <span className={cn(
               "text-sm whitespace-nowrap transition-all",
               collapsed ? "opacity-0 w-0 hidden" : "opacity-100"
             )}>
               {item.name}
             </span>
          </div>
          {!collapsed && depth === 0 && (
             <ChevronDown className={cn(
               "w-3.5 h-3.5 shrink-0 transition-transform text-gray-400",
               expanded ? "rotate-0" : "-rotate-90"
             )} />
          )}
        </button>
      )}

      {hasChildren && !collapsed && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-0.5 overflow-hidden mt-0.5"
            >
              {item.items!.map((subItem, idx) => (
                <React.Fragment key={idx}>
                  <NavItemComponent 
                    item={subItem} 
                    depth={depth + 1} 
                    currentPath={currentPath} 
                    collapsed={collapsed}
                  />
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

export function Sidebar({ 
  collapsed, 
  setCollapsed
}: { 
  collapsed: boolean; 
  setCollapsed: (c: boolean) => void;
}) {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <motion.aside
      initial={{ width: 280 }}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
      className="h-screen sticky top-0 border-r border-black/[0.04] bg-[#f8f9fa] flex flex-col pt-6 pb-6 shadow-[4px_0_24px_-4px_rgba(0,0,0,0.02)] z-40 overflow-y-auto overflow-x-hidden no-scrollbar"
    >
      <div className="flex items-center justify-between mb-8 px-5 shrink-0">
        <motion.div
          animate={{ opacity: collapsed ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className={cn("flex items-center gap-3 overflow-hidden whitespace-nowrap", collapsed && "pointer-events-none w-0")}
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 shrink-0">
            <div className="w-3 h-3 bg-white rounded-full" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-gray-900">Umar Admin</span>
        </motion.div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors absolute right-4 z-50 bg-white shadow-sm border border-black/5"
        >
          {collapsed ? <Menu className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex flex-col gap-1 px-3">
        {navigation.map((item, idx) => (
          <React.Fragment key={idx}>
            <NavItemComponent 
              item={item} 
              currentPath={currentPath}
              collapsed={collapsed}
            />
          </React.Fragment>
        ))}
      </div>
    </motion.aside>
  );
}
