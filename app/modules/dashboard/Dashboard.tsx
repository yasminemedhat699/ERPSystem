import { KPICard } from '../../components/erp/KPICard';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { Card } from '../../components/ui/card';
import { 
  DollarSign, TrendingDown, TrendingUp, Wallet, 
  FileText, AlertCircle, CheckCircle, Clock 
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Badge } from '../../components/ui/badge';

const revenueData = [
  { month: 'Jan', revenue: 45000, expenses: 32000 },
  { month: 'Feb', revenue: 52000, expenses: 35000 },
  { month: 'Mar', revenue: 48000, expenses: 33000 },
  { month: 'Apr', revenue: 61000, expenses: 38000 },
  { month: 'May', revenue: 55000, expenses: 36000 },
  { month: 'Jun', revenue: 67000, expenses: 40000 },
  { month: 'Jul', revenue: 72000, expenses: 42000 },
  { month: 'Aug', revenue: 68000, expenses: 41000 },
  { month: 'Sep', revenue: 75000, expenses: 43000 },
  { month: 'Oct', revenue: 82000, expenses: 45000 },
  { month: 'Nov', revenue: 78000, expenses: 44000 },
  { month: 'Dec', revenue: 85000, expenses: 46000 },
];

const cashFlowData = [
  { month: 'Jan', inflow: 65000, outflow: 52000 },
  { month: 'Feb', inflow: 72000, outflow: 58000 },
  { month: 'Mar', inflow: 68000, outflow: 54000 },
  { month: 'Apr', inflow: 81000, outflow: 62000 },
  { month: 'May', inflow: 75000, outflow: 59000 },
  { month: 'Jun', inflow: 87000, outflow: 65000 },
];

const expenseCategories = [
  { name: 'Payroll', value: 45000, color: '#3A86FF' },
  { name: 'Operations', value: 28000, color: '#5BC0BE' },
  { name: 'Marketing', value: 18000, color: '#06D6A0' },
  { name: 'Technology', value: 15000, color: '#FFD166' },
  { name: 'Other', value: 12000, color: '#EF476F' },
];

const recentTransactions = [
  { id: 'TXN-001', date: '2026-03-15', description: 'Payment from Acme Corp', amount: '$12,450', type: 'Income', status: 'Completed' },
  { id: 'TXN-002', date: '2026-03-15', description: 'Office Supplies Purchase', amount: '$850', type: 'Expense', status: 'Completed' },
  { id: 'TXN-003', date: '2026-03-14', description: 'Salary Payment - March', amount: '$45,000', type: 'Expense', status: 'Completed' },
  { id: 'TXN-004', date: '2026-03-14', description: 'Invoice Payment - INV-1234', amount: '$8,200', type: 'Income', status: 'Pending' },
  { id: 'TXN-005', date: '2026-03-13', description: 'Software Subscription', amount: '$499', type: 'Expense', status: 'Completed' },
];

const alerts = [
  { id: 1, type: 'warning', message: '5 invoices overdue totaling $23,450', action: 'View Invoices' },
  { id: 2, type: 'info', message: '12 pending approval requests', action: 'Review' },
  { id: 3, type: 'success', message: 'Monthly reconciliation completed', action: 'View Report' },
];

const transactionColumns: Column[] = [
  { key: 'id', label: 'ID', width: '100px' },
  { key: 'date', label: 'Date', width: '120px' },
  { key: 'description', label: 'Description' },
  { 
    key: 'amount', 
    label: 'Amount',
    render: (value, row) => (
      <span className={row.type === 'Income' ? 'text-[#06D6A0] font-medium' : 'text-[#EF476F] font-medium'}>
        {row.type === 'Income' ? '+' : '-'}{value}
      </span>
    )
  },
  { 
    key: 'type', 
    label: 'Type',
    render: (value) => (
      <Badge variant="outline" className={value === 'Income' ? 'bg-[#06D6A0]/10 text-[#06D6A0] border-0' : 'bg-[#EF476F]/10 text-[#EF476F] border-0'}>
        {value}
      </Badge>
    )
  },
  { 
    key: 'status', 
    label: 'Status',
    render: (value) => <StatusBadge status={value} />
  },
];

export function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your financial performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Revenue"
          value="$788,000"
          change={12.5}
          changeLabel="vs last month"
          icon={DollarSign}
          trend="up"
          color="success"
        />
        <KPICard
          title="Total Expenses"
          value="$509,000"
          change={8.3}
          changeLabel="vs last month"
          icon={TrendingDown}
          trend="up"
          color="danger"
        />
        <KPICard
          title="Net Profit"
          value="$279,000"
          change={18.2}
          changeLabel="vs last month"
          icon={TrendingUp}
          trend="up"
          color="accent"
        />
        <KPICard
          title="Cash Balance"
          value="$456,320"
          change={5.1}
          changeLabel="vs last month"
          icon={Wallet}
          trend="up"
          color="primary"
        />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Accounts Receivable"
          value="$123,450"
          icon={FileText}
          color="warning"
        />
        <KPICard
          title="Accounts Payable"
          value="$67,890"
          icon={FileText}
          color="danger"
        />
        <KPICard
          title="Pending Invoices"
          value="18"
          icon={Clock}
          color="accent"
        />
        <KPICard
          title="Tax Liability"
          value="$45,670"
          icon={AlertCircle}
          color="primary"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue vs Expenses */}
        <Card className="lg:col-span-2 p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EBF0" />
              <XAxis dataKey="month" stroke="#6E7491" />
              <YAxis stroke="#6E7491" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E8EBF0',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stackId="1" 
                stroke="#06D6A0" 
                fill="#06D6A0" 
                fillOpacity={0.6}
                name="Revenue"
              />
              <Area 
                type="monotone" 
                dataKey="expenses" 
                stackId="2" 
                stroke="#EF476F" 
                fill="#EF476F" 
                fillOpacity={0.6}
                name="Expenses"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Expense Categories */}
        <Card className="p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Expense Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseCategories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {expenseCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E8EBF0',
                  borderRadius: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Cash Flow Chart */}
      <Card className="p-6 rounded-[14px] border border-border/50">
        <h3 className="text-lg font-semibold mb-4">Cash Flow Analysis</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={cashFlowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8EBF0" />
            <XAxis dataKey="month" stroke="#6E7491" />
            <YAxis stroke="#6E7491" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E8EBF0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Bar dataKey="inflow" fill="#06D6A0" radius={[8, 8, 0, 0]} name="Cash Inflow" />
            <Bar dataKey="outflow" fill="#EF476F" radius={[8, 8, 0, 0]} name="Cash Outflow" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Transactions & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
          <DataTable columns={transactionColumns} data={recentTransactions} />
        </div>

        {/* Alerts & Tasks */}
        <div className="space-y-6">
          <Card className="p-6 rounded-[14px] border border-border/50">
            <h3 className="text-lg font-semibold mb-4">Alerts</h3>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-3 rounded-lg ${
                    alert.type === 'warning' ? 'bg-[#FFD166]/10' :
                    alert.type === 'info' ? 'bg-[#3A86FF]/10' :
                    'bg-[#06D6A0]/10'
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {alert.type === 'warning' && <AlertCircle className="w-4 h-4 text-[#FFD166] mt-0.5" />}
                    {alert.type === 'info' && <Clock className="w-4 h-4 text-[#3A86FF] mt-0.5" />}
                    {alert.type === 'success' && <CheckCircle className="w-4 h-4 text-[#06D6A0] mt-0.5" />}
                    <p className="text-sm flex-1">{alert.message}</p>
                  </div>
                  <button className="text-xs text-primary font-medium hover:underline">
                    {alert.action} →
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 rounded-[14px] border border-border/50">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <p className="text-sm font-medium">Create Invoice</p>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <p className="text-sm font-medium">Record Expense</p>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <p className="text-sm font-medium">Add Customer</p>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <p className="text-sm font-medium">Generate Report</p>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
