
import React from 'react';
import { Overview as AnalyticsOverview } from './pages/modules/analytics/Overview';
import { Revenue as AnalyticsRevenue } from './pages/modules/analytics/Revenue';
import { Traffic as AnalyticsTraffic } from './pages/modules/analytics/Traffic';
import { Users as AnalyticsUsers } from './pages/modules/analytics/Users';
import { Conversion as AnalyticsConversion } from './pages/modules/analytics/Conversion';
import { Realtime as AnalyticsRealtime } from './pages/modules/analytics/Realtime';
import { Campaigns as AnalyticsCampaigns } from './pages/modules/analytics/Campaigns';
import { Reports as AnalyticsReports } from './pages/modules/analytics/Reports';
import { Leads as CrmLeads } from './pages/modules/crm/Leads';
import { LeadDetails as CrmLeadDetails } from './pages/modules/crm/LeadDetails';
import { Contacts as CrmContacts } from './pages/modules/crm/Contacts';
import { ContactProfile as CrmContactProfile } from './pages/modules/crm/ContactProfile';
import { Companies as CrmCompanies } from './pages/modules/crm/Companies';
import { Pipeline as CrmPipeline } from './pages/modules/crm/Pipeline';
import { DealDetails as CrmDealDetails } from './pages/modules/crm/DealDetails';
import { SalesReports as CrmSalesReports } from './pages/modules/crm/SalesReports';
import { Activities as CrmActivities } from './pages/modules/crm/Activities';
import { Tasks as CrmTasks } from './pages/modules/crm/Tasks';
import { ProductsGrid as EcommerceProductsGrid } from './pages/modules/ecommerce/ProductsGrid';
import { ProductsList as EcommerceProductsList } from './pages/modules/ecommerce/ProductsList';
import { ProductDetails as EcommerceProductDetails } from './pages/modules/ecommerce/ProductDetails';
import { AddProduct as EcommerceAddProduct } from './pages/modules/ecommerce/AddProduct';
import { Categories as EcommerceCategories } from './pages/modules/ecommerce/Categories';
import { Orders as EcommerceOrders } from './pages/modules/ecommerce/Orders';
import { OrderDetails as EcommerceOrderDetails } from './pages/modules/ecommerce/OrderDetails';
import { Customers as EcommerceCustomers } from './pages/modules/ecommerce/Customers';
import { CustomerProfile as EcommerceCustomerProfile } from './pages/modules/ecommerce/CustomerProfile';
import { Reviews as EcommerceReviews } from './pages/modules/ecommerce/Reviews';
import { Discounts as EcommerceDiscounts } from './pages/modules/ecommerce/Discounts';
import { Checkout as EcommerceCheckout } from './pages/modules/ecommerce/Checkout';
import { Invoices as EcommerceInvoices } from './pages/modules/ecommerce/Invoices';
import { Payments as EcommercePayments } from './pages/modules/ecommerce/Payments';
import { Shipping as EcommerceShipping } from './pages/modules/ecommerce/Shipping';
import { Overview as ProjectsOverview } from './pages/modules/projects/Overview';
import { Details as ProjectsDetails } from './pages/modules/projects/Details';
import { Tasks as ProjectsTasks } from './pages/modules/projects/Tasks';
import { Kanban as ProjectsKanban } from './pages/modules/projects/Kanban';
import { Calendar as ProjectsCalendar } from './pages/modules/projects/Calendar';
import { Timeline as ProjectsTimeline } from './pages/modules/projects/Timeline';
import { Team as ProjectsTeam } from './pages/modules/projects/Team';
import { Files as ProjectsFiles } from './pages/modules/projects/Files';
import { Notes as ProjectsNotes } from './pages/modules/projects/Notes';
import { Overview as FinanceOverview } from './pages/modules/finance/Overview';
import { Transactions as FinanceTransactions } from './pages/modules/finance/Transactions';
import { Expenses as FinanceExpenses } from './pages/modules/finance/Expenses';
import { Revenue as FinanceRevenue } from './pages/modules/finance/Revenue';
import { Budget as FinanceBudget } from './pages/modules/finance/Budget';
import { ProfitLoss as FinanceProfitLoss } from './pages/modules/finance/ProfitLoss';
import { PaymentHistory as FinancePaymentHistory } from './pages/modules/finance/PaymentHistory';
import { Billing as FinanceBilling } from './pages/modules/finance/Billing';
import { List as UsersList } from './pages/modules/users/List';
import { Profile as UsersProfile } from './pages/modules/users/Profile';
import { Add as UsersAdd } from './pages/modules/users/Add';
import { Roles as UsersRoles } from './pages/modules/users/Roles';
import { Teams as UsersTeams } from './pages/modules/users/Teams';
import { Activity as UsersActivity } from './pages/modules/users/Activity';
import { Security as UsersSecurity } from './pages/modules/users/Security';
import { Inbox as CommunicationInbox } from './pages/modules/communication/Inbox';
import { EmailDetail as CommunicationEmailDetail } from './pages/modules/communication/EmailDetail';
import { Compose as CommunicationCompose } from './pages/modules/communication/Compose';
import { Chat as CommunicationChat } from './pages/modules/communication/Chat';
import { GroupChat as CommunicationGroupChat } from './pages/modules/communication/GroupChat';
import { Notifications as CommunicationNotifications } from './pages/modules/communication/Notifications';
import { Comments as CommunicationComments } from './pages/modules/communication/Comments';
import { FullCalendar as CalendarFullCalendar } from './pages/modules/calendar/FullCalendar';
import { EventDetails as CalendarEventDetails } from './pages/modules/calendar/EventDetails';
import { AddEvent as CalendarAddEvent } from './pages/modules/calendar/AddEvent';
import { Schedule as CalendarSchedule } from './pages/modules/calendar/Schedule';
import { Agenda as CalendarAgenda } from './pages/modules/calendar/Agenda';
import { Timeline as CalendarTimeline } from './pages/modules/calendar/Timeline';
import { Manager as FilesManager } from './pages/modules/files/Manager';
import { Gallery as FilesGallery } from './pages/modules/files/Gallery';
import { Upload as FilesUpload } from './pages/modules/files/Upload';
import { Shared as FilesShared } from './pages/modules/files/Shared';
import { Preview as FilesPreview } from './pages/modules/files/Preview';
import { General as SettingsGeneral } from './pages/modules/settings/General';
import { Appearance as SettingsAppearance } from './pages/modules/settings/Appearance';
import { Theme as SettingsTheme } from './pages/modules/settings/Theme';
import { Notifications as SettingsNotifications } from './pages/modules/settings/Notifications';
import { Billing as SettingsBilling } from './pages/modules/settings/Billing';
import { Security as SettingsSecurity } from './pages/modules/settings/Security';
import { API as SettingsAPI } from './pages/modules/settings/API';
import { Integrations as SettingsIntegrations } from './pages/modules/settings/Integrations';
import { ConnectedApps as SettingsConnectedApps } from './pages/modules/settings/ConnectedApps';
import { Login as AuthLogin } from './pages/modules/auth/Login';
import { Register as AuthRegister } from './pages/modules/auth/Register';
import { ForgotPassword as AuthForgotPassword } from './pages/modules/auth/ForgotPassword';
import { ResetPassword as AuthResetPassword } from './pages/modules/auth/ResetPassword';
import { VerifyEmail as AuthVerifyEmail } from './pages/modules/auth/VerifyEmail';
import { LockScreen as AuthLockScreen } from './pages/modules/auth/LockScreen';
import { TwoFactor as AuthTwoFactor } from './pages/modules/auth/TwoFactor';
import { FAQ as SupportFAQ } from './pages/modules/support/FAQ';
import { HelpCenter as SupportHelpCenter } from './pages/modules/support/HelpCenter';
import { Documentation as SupportDocumentation } from './pages/modules/support/Documentation';
import { Contact as SupportContact } from './pages/modules/support/Contact';
import { Pricing as SupportPricing } from './pages/modules/support/Pricing';
import { Testimonials as SupportTestimonials } from './pages/modules/support/Testimonials';
import { Changelog as SupportChangelog } from './pages/modules/support/Changelog';
import { NotFound as SupportNotFound } from './pages/modules/support/NotFound';
import { ServerError as SupportServerError } from './pages/modules/support/ServerError';
import { Maintenance as SupportMaintenance } from './pages/modules/support/Maintenance';

import { Homepage as EcommerceHomepage } from './pages/modules/ecommerce/Homepage';
import { ProductsFilter as EcommerceProductsFilter } from './pages/modules/ecommerce/ProductsFilter';
import { Cart as EcommerceCart } from './pages/modules/ecommerce/Cart';

export const appRoutes = [
  { path: 'modules/ecommerce/homepage', element: <EcommerceHomepage /> },
  { path: 'modules/ecommerce/productsfilter', element: <EcommerceProductsFilter /> },
  { path: 'modules/ecommerce/cart', element: <EcommerceCart /> },

  { path: 'modules/analytics/overview', element: <AnalyticsOverview /> },
  { path: 'modules/analytics/revenue', element: <AnalyticsRevenue /> },
  { path: 'modules/analytics/traffic', element: <AnalyticsTraffic /> },
  { path: 'modules/analytics/users', element: <AnalyticsUsers /> },
  { path: 'modules/analytics/conversion', element: <AnalyticsConversion /> },
  { path: 'modules/analytics/realtime', element: <AnalyticsRealtime /> },
  { path: 'modules/analytics/campaigns', element: <AnalyticsCampaigns /> },
  { path: 'modules/analytics/reports', element: <AnalyticsReports /> },
  { path: 'modules/crm/leads', element: <CrmLeads /> },
  { path: 'modules/crm/leaddetails', element: <CrmLeadDetails /> },
  { path: 'modules/crm/contacts', element: <CrmContacts /> },
  { path: 'modules/crm/contactprofile', element: <CrmContactProfile /> },
  { path: 'modules/crm/companies', element: <CrmCompanies /> },
  { path: 'modules/crm/pipeline', element: <CrmPipeline /> },
  { path: 'modules/crm/dealdetails', element: <CrmDealDetails /> },
  { path: 'modules/crm/salesreports', element: <CrmSalesReports /> },
  { path: 'modules/crm/activities', element: <CrmActivities /> },
  { path: 'modules/crm/tasks', element: <CrmTasks /> },
  { path: 'modules/ecommerce/productsgrid', element: <EcommerceProductsGrid /> },
  { path: 'modules/ecommerce/productslist', element: <EcommerceProductsList /> },
  { path: 'modules/ecommerce/productdetails', element: <EcommerceProductDetails /> },
  { path: 'modules/ecommerce/addproduct', element: <EcommerceAddProduct /> },
  { path: 'modules/ecommerce/categories', element: <EcommerceCategories /> },
  { path: 'modules/ecommerce/orders', element: <EcommerceOrders /> },
  { path: 'modules/ecommerce/orderdetails', element: <EcommerceOrderDetails /> },
  { path: 'modules/ecommerce/customers', element: <EcommerceCustomers /> },
  { path: 'modules/ecommerce/customerprofile', element: <EcommerceCustomerProfile /> },
  { path: 'modules/ecommerce/reviews', element: <EcommerceReviews /> },
  { path: 'modules/ecommerce/discounts', element: <EcommerceDiscounts /> },
  { path: 'modules/ecommerce/checkout', element: <EcommerceCheckout /> },
  { path: 'modules/ecommerce/invoices', element: <EcommerceInvoices /> },
  { path: 'modules/ecommerce/payments', element: <EcommercePayments /> },
  { path: 'modules/ecommerce/shipping', element: <EcommerceShipping /> },
  { path: 'modules/projects/overview', element: <ProjectsOverview /> },
  { path: 'modules/projects/details', element: <ProjectsDetails /> },
  { path: 'modules/projects/tasks', element: <ProjectsTasks /> },
  { path: 'modules/projects/kanban', element: <ProjectsKanban /> },
  { path: 'modules/projects/calendar', element: <ProjectsCalendar /> },
  { path: 'modules/projects/timeline', element: <ProjectsTimeline /> },
  { path: 'modules/projects/team', element: <ProjectsTeam /> },
  { path: 'modules/projects/files', element: <ProjectsFiles /> },
  { path: 'modules/projects/notes', element: <ProjectsNotes /> },
  { path: 'modules/finance/overview', element: <FinanceOverview /> },
  { path: 'modules/finance/transactions', element: <FinanceTransactions /> },
  { path: 'modules/finance/expenses', element: <FinanceExpenses /> },
  { path: 'modules/finance/revenue', element: <FinanceRevenue /> },
  { path: 'modules/finance/budget', element: <FinanceBudget /> },
  { path: 'modules/finance/profitloss', element: <FinanceProfitLoss /> },
  { path: 'modules/finance/paymenthistory', element: <FinancePaymentHistory /> },
  { path: 'modules/finance/billing', element: <FinanceBilling /> },
  { path: 'modules/users/list', element: <UsersList /> },
  { path: 'modules/users/profile', element: <UsersProfile /> },
  { path: 'modules/users/add', element: <UsersAdd /> },
  { path: 'modules/users/roles', element: <UsersRoles /> },
  { path: 'modules/users/teams', element: <UsersTeams /> },
  { path: 'modules/users/activity', element: <UsersActivity /> },
  { path: 'modules/users/security', element: <UsersSecurity /> },
  { path: 'modules/communication/inbox', element: <CommunicationInbox /> },
  { path: 'modules/communication/emaildetail', element: <CommunicationEmailDetail /> },
  { path: 'modules/communication/compose', element: <CommunicationCompose /> },
  { path: 'modules/communication/chat', element: <CommunicationChat /> },
  { path: 'modules/communication/groupchat', element: <CommunicationGroupChat /> },
  { path: 'modules/communication/notifications', element: <CommunicationNotifications /> },
  { path: 'modules/communication/comments', element: <CommunicationComments /> },
  { path: 'modules/calendar/fullcalendar', element: <CalendarFullCalendar /> },
  { path: 'modules/calendar/eventdetails', element: <CalendarEventDetails /> },
  { path: 'modules/calendar/addevent', element: <CalendarAddEvent /> },
  { path: 'modules/calendar/schedule', element: <CalendarSchedule /> },
  { path: 'modules/calendar/agenda', element: <CalendarAgenda /> },
  { path: 'modules/calendar/timeline', element: <CalendarTimeline /> },
  { path: 'modules/files/manager', element: <FilesManager /> },
  { path: 'modules/files/gallery', element: <FilesGallery /> },
  { path: 'modules/files/upload', element: <FilesUpload /> },
  { path: 'modules/files/shared', element: <FilesShared /> },
  { path: 'modules/files/preview', element: <FilesPreview /> },
  { path: 'modules/settings/general', element: <SettingsGeneral /> },
  { path: 'modules/settings/appearance', element: <SettingsAppearance /> },
  { path: 'modules/settings/theme', element: <SettingsTheme /> },
  { path: 'modules/settings/notifications', element: <SettingsNotifications /> },
  { path: 'modules/settings/billing', element: <SettingsBilling /> },
  { path: 'modules/settings/security', element: <SettingsSecurity /> },
  { path: 'modules/settings/api', element: <SettingsAPI /> },
  { path: 'modules/settings/integrations', element: <SettingsIntegrations /> },
  { path: 'modules/settings/connectedapps', element: <SettingsConnectedApps /> },
  { path: 'modules/auth/login', element: <AuthLogin /> },
  { path: 'modules/auth/register', element: <AuthRegister /> },
  { path: 'modules/auth/forgotpassword', element: <AuthForgotPassword /> },
  { path: 'modules/auth/resetpassword', element: <AuthResetPassword /> },
  { path: 'modules/auth/verifyemail', element: <AuthVerifyEmail /> },
  { path: 'modules/auth/lockscreen', element: <AuthLockScreen /> },
  { path: 'modules/auth/twofactor', element: <AuthTwoFactor /> },
  { path: 'modules/support/faq', element: <SupportFAQ /> },
  { path: 'modules/support/helpcenter', element: <SupportHelpCenter /> },
  { path: 'modules/support/documentation', element: <SupportDocumentation /> },
  { path: 'modules/support/contact', element: <SupportContact /> },
  { path: 'modules/support/pricing', element: <SupportPricing /> },
  { path: 'modules/support/testimonials', element: <SupportTestimonials /> },
  { path: 'modules/support/changelog', element: <SupportChangelog /> },
  { path: 'modules/support/notfound', element: <SupportNotFound /> },
  { path: 'modules/support/servererror', element: <SupportServerError /> },
  { path: 'modules/support/maintenance', element: <SupportMaintenance /> },
];
