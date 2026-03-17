import { PageHeader } from '../../components/erp/PageHeader';
import { KPICard } from '../../components/erp/KPICard';
import { Card } from '../../components/ui/card';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { FileText, AlertCircle, TrendingUp, Calendar } from 'lucide-react';
import { Progress } from '../../components/ui/progress';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const taxLiabilities = [
  { month: 'Jan', vat: 12450, income: 8900, payroll: 15600 },
  { month: 'Feb', vat: 13200, income: 9100, payroll: 15800 },
  { month: 'Mar', vat: 11800, income: 8700, payroll: 16200 },
  { month: 'Apr', vat: 14500, income: 9500, payroll: 16000 },
  { month: 'May', vat: 13900, income: 9200, payroll: 16400 },
  { month: 'Jun', vat: 15200, income: 9800, payroll: 16800 },
];

const taxReturns = [
  { id: 'TAX-001', type: 'VAT Return', period: 'Q1 2026', dueDate: '2026-04-30', amount: '$37,450', status: 'Pending' },
  { id: 'TAX-002', type: 'Income Tax', period: 'March 2026', dueDate: '2026-04-15', amount: '$8,700', status: 'Pending' },
  { id: 'TAX-003', type: 'Payroll Tax', period: 'March 2026', dueDate: '2026-04-10', amount: '$16,200', status: 'Pending' },
  { id: 'TAX-004', type: 'VAT Return', period: 'Q4 2025', dueDate: '2026-01-31', amount: '$41,230', status: 'Completed' },
  { id: 'TAX-005', type: 'Annual Return', period: '2025', dueDate: '2026-03-31', amount: '$125,450', status: 'Completed' },
];

const columns: Column[] = [
  { key: 'id', label: 'Return ID', width: '120px' },
  { key: 'type', label: 'Type', width: '150px' },
  { key: 'period', label: 'Period', width: '150px' },
  { key: 'dueDate', label: 'Due Date', width: '120px' },
  { 
    key: 'amount', 
    label: 'Amount', 
    width: '120px',
    render: (value) => <span className="font-medium">{value}</span>
  },
  { 
    key: 'status', 
    label: 'Status', 
    width: '120px',
    render: (value) => <StatusBadge status={value} />
  },
];

const upcomingDeadlines = [
  { task: 'Payroll Tax Filing', date: '2026-04-10', daysLeft: 25, progress: 60 },
  { task: 'Income Tax Payment', date: '2026-04-15', daysLeft: 30, progress: 40 },
  { task: 'VAT Return Submission', date: '2026-04-30', daysLeft: 45, progress: 20 },
];

export function TaxManagement() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Tax Management"
        subtitle="Track tax obligations and compliance"
        primaryAction={{
          label: 'File Tax Return',
          onClick: () => console.log('File return'),
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Tax Liability"
          value="$62,350"
          change={8.3}
          changeLabel="vs last month"
          icon={FileText}
          trend="up"
          color="danger"
        />
        <KPICard
          title="VAT Payable"
          value="$15,200"
          icon={FileText}
          color="warning"
        />
        <KPICard
          title="Pending Returns"
          value="3"
          icon={AlertCircle}
          color="accent"
        />
        <KPICard
          title="Next Deadline"
          value="25 days"
          icon={Calendar}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Tax Liabilities Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taxLiabilities}>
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
              <Bar dataKey="vat" fill="#3A86FF" radius={[8, 8, 0, 0]} name="VAT" />
              <Bar dataKey="income" fill="#5BC0BE" radius={[8, 8, 0, 0]} name="Income Tax" />
              <Bar dataKey="payroll" fill="#FFD166" radius={[8, 8, 0, 0]} name="Payroll Tax" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Upcoming Deadlines</h3>
          <div className="space-y-4">
            {upcomingDeadlines.map((deadline, index) => (
              <div key={index} className="p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">{deadline.task}</p>
                  <span className="text-xs text-muted-foreground">{deadline.daysLeft} days</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">Due: {deadline.date}</p>
                <Progress value={deadline.progress} className="h-2" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Tax Returns</h3>
        <DataTable
          columns={columns}
          data={taxReturns}
          onView={(row) => console.log('View', row)}
          onEdit={(row) => console.log('Edit', row)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Tax Compliance Checklist</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-[#06D6A0]/10 rounded-lg">
              <div className="w-5 h-5 bg-[#06D6A0] rounded-full flex items-center justify-center text-white text-xs">✓</div>
              <span className="text-sm">Q4 2025 VAT Return Filed</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#06D6A0]/10 rounded-lg">
              <div className="w-5 h-5 bg-[#06D6A0] rounded-full flex items-center justify-center text-white text-xs">✓</div>
              <span className="text-sm">Annual Tax Return 2025 Filed</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#FFD166]/10 rounded-lg">
              <div className="w-5 h-5 bg-[#FFD166] rounded-full flex items-center justify-center text-white text-xs">!</div>
              <span className="text-sm">Q1 2026 VAT Return - In Progress</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
              <div className="w-5 h-5 bg-muted rounded-full flex items-center justify-center text-xs">○</div>
              <span className="text-sm">March 2026 Payroll Tax - Pending</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Tax Summary Q1 2026</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">VAT Collected</span>
              <span className="font-medium">$37,450</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">VAT Paid</span>
              <span className="font-medium">$12,200</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#3A86FF]/10 rounded-lg">
              <span className="text-sm font-medium">Net VAT Payable</span>
              <span className="font-semibold text-[#3A86FF]">$25,250</span>
            </div>
            <div className="h-px bg-border my-2"></div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">Income Tax</span>
              <span className="font-medium">$26,800</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">Payroll Tax</span>
              <span className="font-medium">$48,200</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
