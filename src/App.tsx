import React from 'react';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Overview } from './pages/Overview';
import { Analytics } from './pages/Analytics';
import { Customers } from './pages/Customers';
import { Settings } from './pages/Settings';
import { Goals } from './pages/Goals';
import { Calendar } from './pages/Calendar';
import { Reports } from './pages/Reports';
import { Tasks } from './pages/Tasks';
import { Invoices } from './pages/Invoices';
import { Messages } from './pages/Messages';
import { Integrations } from './pages/Integrations';
import { Team } from './pages/Team';
import { Help } from './pages/Help';

// New Dashboards
import { CrmDashboard } from './pages/dashboards/CrmDashboard';
import { EcommerceDashboard } from './pages/dashboards/EcommerceDashboard';
import { FinanceDashboard } from './pages/dashboards/FinanceDashboard';
import { ProjectDashboard } from './pages/dashboards/ProjectDashboard';

// CRM
import { LeadsManager } from './pages/crm/LeadsManager';
import { DealPipeline } from './pages/crm/DealPipeline';

// Ecommerce
import { ProductList } from './pages/ecommerce/ProductList';
import { OrderManager } from './pages/ecommerce/OrderManager';

// UI Components Library
import { ComponentLibrary } from './pages/ui/ComponentLibrary';

// Generated Module Routes
import { appRoutes } from './AppRoutes';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* We can expose auth routes outside layout later, but for now map everything inside AppLayout if it's not a module, or just dump module routes here */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboards/overview" replace />} />
          
          {/* Main Dashboards */}
          <Route path="dashboards">
            <Route path="overview" element={<Overview />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="crm" element={<CrmDashboard />} />
            <Route path="ecommerce" element={<EcommerceDashboard />} />
            <Route path="finance" element={<FinanceDashboard />} />
            <Route path="projects" element={<ProjectDashboard />} />
          </Route>

          {/* CRM & Productivity */}
          <Route path="crm">
            <Route path="leads" element={<LeadsManager />} />
            <Route path="pipeline" element={<DealPipeline />} />
            <Route path="customers" element={<Customers />} />
            <Route path="tasks" element={<Tasks />} />
          </Route>

          {/* Ecommerce */}
          <Route path="ecommerce">
            <Route path="products" element={<ProductList />} />
            <Route path="orders" element={<OrderManager />} />
            <Route path="invoices" element={<Invoices />} />
          </Route>

          {/* Workspace */}
          <Route path="workspace">
            <Route path="messages" element={<Messages />} />
            <Route path="goals" element={<Goals />} />
            <Route path="calendar" element={<Calendar />} />
          </Route>

          {/* System */}
          <Route path="system">
            <Route path="reports" element={<Reports />} />
            <Route path="integrations" element={<Integrations />} />
            <Route path="team" element={<Team />} />
            <Route path="settings" element={<Settings />} />
            <Route path="components" element={<ComponentLibrary />} />
            <Route path="help" element={<Help />} />
          </Route>

          {/* Auto-generated extensive routes */}
          {appRoutes.map((route, idx) => (
             <Route key={idx} path={route.path} element={route.element} />
          ))}
        </Route>
      </Routes>
    </Router>
  );
}
