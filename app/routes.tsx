import { createBrowserRouter } from 'react-router';
import { MainLayout } from './layout/MainLayout';
import { Dashboard } from './modules/dashboard/Dashboard';
import { ChartOfAccounts } from './modules/accounting/ChartOfAccounts';
import { Invoices } from './modules/sales/Invoices';
import { Products } from './modules/inventory/Products';
import { Employees } from './modules/hr/Employees';
import { Customers } from './modules/crm/Customers';
import { ProjectDashboard } from './modules/projects/ProjectDashboard';
import { BankAccounts } from './modules/banking/BankAccounts';
import { FinancialReports } from './modules/reports/FinancialReports';
import { Settings } from './modules/settings/Settings';
import { PurchaseOrders } from './modules/purchases/PurchaseOrders';
import { TaxManagement } from './modules/tax/TaxManagement';
import { AdminPanel } from './modules/admin/AdminPanel';

// Placeholder component for routes not yet implemented
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        <p className="text-muted-foreground">This module is under development</p>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      // Dashboard
      { index: true, Component: Dashboard },
      
      // Accounting Module
      { path: 'accounting/chart-of-accounts', Component: ChartOfAccounts },
      { path: 'accounting/journal-entries', element: <ComingSoon title="Journal Entries" /> },
      { path: 'accounting/general-ledger', element: <ComingSoon title="General Ledger" /> },
      { path: 'accounting/trial-balance', element: <ComingSoon title="Trial Balance" /> },
      { path: 'accounting/profit-loss', element: <ComingSoon title="Profit & Loss" /> },
      { path: 'accounting/balance-sheet', element: <ComingSoon title="Balance Sheet" /> },
      { path: 'accounting/closing-entries', element: <ComingSoon title="Closing Entries" /> },
      
      // Sales Module
      { path: 'sales/dashboard', element: <ComingSoon title="Sales Dashboard" /> },
      { path: 'sales/invoices', Component: Invoices },
      { path: 'sales/recurring-invoices', element: <ComingSoon title="Recurring Invoices" /> },
      { path: 'sales/payments', element: <ComingSoon title="Customer Payments" /> },
      { path: 'sales/orders', element: <ComingSoon title="Sales Orders" /> },
      { path: 'sales/quotes', element: <ComingSoon title="Quotes" /> },
      
      // Purchases Module
      { path: 'purchases/dashboard', element: <ComingSoon title="Purchase Dashboard" /> },
      { path: 'purchases/orders', Component: PurchaseOrders },
      { path: 'purchases/invoices', element: <ComingSoon title="Supplier Invoices" /> },
      { path: 'purchases/payments', element: <ComingSoon title="Supplier Payments" /> },
      { path: 'purchases/expense-claims', element: <ComingSoon title="Expense Claims" /> },
      
      // Inventory Module
      { path: 'inventory/products', Component: Products },
      { path: 'inventory/categories', element: <ComingSoon title="Categories" /> },
      { path: 'inventory/warehouses', element: <ComingSoon title="Warehouses" /> },
      { path: 'inventory/stock-movements', element: <ComingSoon title="Stock Movements" /> },
      { path: 'inventory/reports', element: <ComingSoon title="Inventory Reports" /> },
      { path: 'inventory/adjustments', element: <ComingSoon title="Stock Adjustments" /> },
      
      // Banking Module
      { path: 'banking/accounts', Component: BankAccounts },
      { path: 'banking/transactions', element: <ComingSoon title="Bank Transactions" /> },
      { path: 'banking/reconciliation', element: <ComingSoon title="Bank Reconciliation" /> },
      { path: 'banking/transfers', element: <ComingSoon title="Bank Transfers" /> },
      
      // Other Financial Modules
      { path: 'cash-management', element: <ComingSoon title="Cash Management" /> },
      { path: 'budgeting', element: <ComingSoon title="Budgeting" /> },
      { path: 'forecasting', element: <ComingSoon title="Forecasting" /> },
      { path: 'expense-management', element: <ComingSoon title="Expense Management" /> },
      { path: 'revenue-tracking', element: <ComingSoon title="Revenue Tracking" /> },
      
      // CRM Module
      { path: 'crm/customers', Component: Customers },
      { path: 'crm/leads', element: <ComingSoon title="Leads" /> },
      { path: 'crm/opportunities', element: <ComingSoon title="Opportunities" /> },
      { path: 'crm/activities', element: <ComingSoon title="Activities" /> },
      
      // Analytics
      { path: 'customer-analytics', element: <ComingSoon title="Customer Analytics" /> },
      { path: 'customer-support', element: <ComingSoon title="Customer Support" /> },
      
      // Vendor Management
      { path: 'vendors/list', element: <ComingSoon title="Vendors" /> },
      { path: 'vendors/contracts', element: <ComingSoon title="Vendor Contracts" /> },
      { path: 'vendors/performance', element: <ComingSoon title="Vendor Performance" /> },
      
      // HR Module
      { path: 'hr/employees', Component: Employees },
      { path: 'hr/departments', element: <ComingSoon title="Departments" /> },
      { path: 'hr/attendance', element: <ComingSoon title="Attendance" /> },
      { path: 'hr/leave', element: <ComingSoon title="Leave Management" /> },
      { path: 'hr/payroll', element: <ComingSoon title="Payroll" /> },
      { path: 'hr/recruitment', element: <ComingSoon title="Recruitment" /> },
      { path: 'hr/performance', element: <ComingSoon title="Performance Reviews" /> },
      
      // Projects Module
      { path: 'projects/dashboard', Component: ProjectDashboard },
      { path: 'projects/list', element: <ComingSoon title="All Projects" /> },
      { path: 'projects/tasks', element: <ComingSoon title="Task Management" /> },
      { path: 'projects/time-tracking', element: <ComingSoon title="Time Tracking" /> },
      { path: 'projects/financials', element: <ComingSoon title="Project Financials" /> },
      
      // Asset Management
      { path: 'assets', element: <ComingSoon title="Asset Management" /> },
      
      // Tax Management
      { path: 'tax/vat', element: <ComingSoon title="VAT Tracking" /> },
      { path: 'tax/reports', element: <ComingSoon title="Tax Reports" /> },
      { path: 'tax/compliance', element: <ComingSoon title="Tax Compliance" /> },
      { path: 'tax/settings', element: <ComingSoon title="Tax Settings" /> },
      { path: 'tax/management', Component: TaxManagement },
      
      // Business Intelligence
      { path: 'bi/reports', Component: FinancialReports },
      { path: 'bi/analytics', element: <ComingSoon title="Analytics" /> },
      { path: 'bi/dashboards', element: <ComingSoon title="Custom Dashboards" /> },
      
      // Workflow
      { path: 'workflow/approvals', element: <ComingSoon title="Approvals" /> },
      { path: 'workflow/automation', element: <ComingSoon title="Workflow Automation" /> },
      { path: 'workflow/notifications', element: <ComingSoon title="Notifications" /> },
      
      // Settings & Admin
      { path: 'settings', Component: Settings },
      { path: 'admin', Component: AdminPanel },
      
      // 404
      { path: '*', element: <ComingSoon title="Page Not Found" /> },
    ],
  },
]);