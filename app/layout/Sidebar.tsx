import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, BookOpen, ShoppingCart, ShoppingBag, Package, 
  Landmark, Wallet, TrendingUp, PieChart, CreditCard, Users, 
  Headphones, UserCheck, FileText, Building, UserPlus, Clock, 
  CalendarDays, DollarSign, FolderKanban, CheckSquare, Timer, 
  HardDrive, BarChart3, FileBarChart, Settings, Shield,
  ChevronDown, ChevronRight, Bell, Search, Calculator
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollArea } from '../components/ui/scroll-area';

interface MenuItem {
  labelKey: string;
  icon: any;
  path?: string;
  badge?: number;
  children?: {
    labelKey: string;
    path: string;
  }[];
}

const getMenuItems = (t: any): MenuItem[] => [
  { labelKey: 'nav.dashboard', icon: LayoutDashboard, path: '/' },
  {
    labelKey: 'nav.accounting',
    icon: BookOpen,
    children: [
      { labelKey: 'nav.chartOfAccounts', path: '/accounting/chart-of-accounts' },
      { labelKey: 'nav.journalEntries', path: '/accounting/journal-entries' },
      { labelKey: 'nav.generalLedger', path: '/accounting/general-ledger' },
      { labelKey: 'nav.trialBalance', path: '/accounting/trial-balance' },
      { labelKey: 'nav.profitLoss', path: '/accounting/profit-loss' },
      { labelKey: 'nav.balanceSheet', path: '/accounting/balance-sheet' },
      { labelKey: 'nav.closingEntries', path: '/accounting/closing-entries' },
    ],
  },
  {
    labelKey: 'nav.sales',
    icon: ShoppingCart,
    children: [
      { labelKey: 'nav.salesDashboard', path: '/sales/dashboard' },
      { labelKey: 'nav.invoices', path: '/sales/invoices' },
      { labelKey: 'nav.recurringInvoices', path: '/sales/recurring-invoices' },
      { labelKey: 'nav.customerPayments', path: '/sales/payments' },
      { labelKey: 'nav.salesOrders', path: '/sales/orders' },
      { labelKey: 'nav.quotes', path: '/sales/quotes' },
    ],
  },
  {
    labelKey: 'nav.purchases',
    icon: ShoppingBag,
    children: [
      { labelKey: 'nav.purchaseDashboard', path: '/purchases/dashboard' },
      { labelKey: 'nav.purchaseOrders', path: '/purchases/orders' },
      { labelKey: 'nav.supplierInvoices', path: '/purchases/invoices' },
      { labelKey: 'nav.supplierPayments', path: '/purchases/payments' },
      { labelKey: 'nav.expenseClaims', path: '/purchases/expense-claims' },
    ],
  },
  {
    labelKey: 'nav.inventory',
    icon: Package,
    children: [
      { labelKey: 'nav.products', path: '/inventory/products' },
      { labelKey: 'nav.categories', path: '/inventory/categories' },
      { labelKey: 'nav.warehouses', path: '/inventory/warehouses' },
      { labelKey: 'nav.stockMovements', path: '/inventory/stock-movements' },
      { labelKey: 'nav.inventoryReports', path: '/inventory/reports' },
      { labelKey: 'nav.stockAdjustments', path: '/inventory/adjustments' },
    ],
  },
  {
    labelKey: 'nav.banking',
    icon: Landmark,
    children: [
      { labelKey: 'nav.bankAccounts', path: '/banking/accounts' },
      { labelKey: 'nav.transactions', path: '/banking/transactions' },
      { labelKey: 'nav.reconciliation', path: '/banking/reconciliation' },
      { labelKey: 'nav.bankTransfers', path: '/banking/transfers' },
    ],
  },
  { labelKey: 'nav.cashManagement', icon: Wallet, path: '/cash-management' },
  { labelKey: 'nav.budgeting', icon: Calculator, path: '/budgeting' },
  { labelKey: 'nav.forecasting', icon: TrendingUp, path: '/forecasting' },
  { labelKey: 'nav.expenseManagement', icon: CreditCard, path: '/expense-management' },
  { labelKey: 'nav.revenueTracking', icon: PieChart, path: '/revenue-tracking' },
  {
    labelKey: 'nav.crm',
    icon: Users,
    children: [
      { labelKey: 'nav.customers', path: '/crm/customers' },
      { labelKey: 'nav.leads', path: '/crm/leads' },
      { labelKey: 'nav.opportunities', path: '/crm/opportunities' },
      { labelKey: 'nav.activities', path: '/crm/activities' },
    ],
  },
  { labelKey: 'nav.customerAnalytics', icon: BarChart3, path: '/customer-analytics' },
  { labelKey: 'nav.customerSupport', icon: Headphones, path: '/customer-support' },
  {
    labelKey: 'nav.vendorManagement',
    icon: UserCheck,
    children: [
      { labelKey: 'nav.vendors', path: '/vendors/list' },
      { labelKey: 'nav.vendorContracts', path: '/vendors/contracts' },
      { labelKey: 'nav.vendorPerformance', path: '/vendors/performance' },
    ],
  },
  {
    labelKey: 'nav.hr',
    icon: Building,
    children: [
      { labelKey: 'nav.employeeDirectory', path: '/hr/employees' },
      { labelKey: 'nav.departments', path: '/hr/departments' },
      { labelKey: 'nav.attendance', path: '/hr/attendance' },
      { labelKey: 'nav.leaveManagement', path: '/hr/leave' },
      { labelKey: 'nav.payroll', path: '/hr/payroll' },
      { labelKey: 'nav.recruitment', path: '/hr/recruitment' },
      { labelKey: 'nav.performanceReviews', path: '/hr/performance' },
    ],
  },
  {
    labelKey: 'nav.projects',
    icon: FolderKanban,
    children: [
      { labelKey: 'nav.projectDashboard', path: '/projects/dashboard' },
      { labelKey: 'nav.allProjects', path: '/projects/list' },
      { labelKey: 'nav.taskManagement', path: '/projects/tasks' },
      { labelKey: 'nav.timeTracking', path: '/projects/time-tracking' },
      { labelKey: 'nav.projectFinancials', path: '/projects/financials' },
    ],
  },
  { labelKey: 'nav.assetManagement', icon: HardDrive, path: '/assets' },
  {
    labelKey: 'nav.tax',
    icon: FileText,
    children: [
      { labelKey: 'nav.vatTracking', path: '/tax/vat' },
      { labelKey: 'nav.taxReports', path: '/tax/reports' },
      { labelKey: 'nav.compliance', path: '/tax/compliance' },
      { labelKey: 'nav.taxSettings', path: '/tax/settings' },
    ],
  },
  {
    labelKey: 'nav.businessIntelligence',
    icon: BarChart3,
    children: [
      { labelKey: 'nav.reports', path: '/bi/reports' },
      { labelKey: 'nav.analytics', path: '/bi/analytics' },
      { labelKey: 'nav.dashboards', path: '/bi/dashboards' },
    ],
  },
  {
    labelKey: 'nav.workflow',
    icon: CheckSquare,
    children: [
      { labelKey: 'nav.approvals', path: '/workflow/approvals' },
      { labelKey: 'nav.automation', path: '/workflow/automation' },
      { labelKey: 'nav.notifications', path: '/workflow/notifications' },
    ],
  },
  { labelKey: 'nav.settings', icon: Settings, path: '/settings' },
  { labelKey: 'nav.adminPanel', icon: Shield, path: '/admin' },
];

function SidebarItem({ item, t }: { item: MenuItem; t: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = item.path === location.pathname || 
    item.children?.some(child => child.path === location.pathname);

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-4 py-2.5 text-sm rounded-lg transition-colors ${
            isActive 
              ? 'bg-[#3A86FF] text-white' 
              : 'text-white/80 hover:bg-white/10'
          }`}
        >
          <div className="flex items-center gap-3">
            <item.icon className="w-4 h-4" />
            <span>{t(item.labelKey)}</span>
          </div>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        {isOpen && (
          <div className="ml-7 mt-1 space-y-1">
            {item.children.map((child) => {
              const isChildActive = child.path === location.pathname;
              return (
                <Link
                  key={child.path}
                  to={child.path}
                  className={`block px-4 py-2 text-sm rounded-lg transition-colors ${
                    isChildActive 
                      ? 'bg-[#3A86FF] text-white' 
                      : 'text-white/70 hover:bg-white/10'
                  }`}
                >
                  {t(child.labelKey)}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path!}
      className={`flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-colors ${
        isActive 
          ? 'bg-[#3A86FF] text-white' 
          : 'text-white/80 hover:bg-white/10'
      }`}
    >
      <item.icon className="w-4 h-4" />
      <span>{t(item.labelKey)}</span>
      {item.badge && (
        <span className="ml-auto bg-[#EF476F] text-white text-xs px-2 py-0.5 rounded-full">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function Sidebar() {
  const { t } = useTranslation();
  const menuItems = getMenuItems(t);

  return (
    <div className="w-64 h-screen bg-[#0B132B] border-r border-white/10 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <h2 className="text-xl font-semibold text-white">Enterprise ERP</h2>
        <p className="text-xs text-white/60 mt-1">Financial Management</p>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <SidebarItem key={index} item={item} t={t} />
          ))}
        </div>
      </ScrollArea>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#3A86FF] flex items-center justify-center text-white font-semibold">
            JD
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-white/60">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}
