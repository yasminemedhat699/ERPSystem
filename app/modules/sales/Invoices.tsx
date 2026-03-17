import { PageHeader, FilterBar } from '../../components/erp/PageHeader';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { KPICard } from '../../components/erp/KPICard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { FileText, DollarSign, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const invoices = [
  { id: 'INV-001', date: '2026-03-15', customer: 'Acme Corporation', amount: '$12,450', dueDate: '2026-04-14', status: 'Paid' },
  { id: 'INV-002', date: '2026-03-14', customer: 'TechStart Inc', amount: '$8,200', dueDate: '2026-04-13', status: 'Pending' },
  { id: 'INV-003', date: '2026-03-13', customer: 'Global Industries', amount: '$15,670', dueDate: '2026-04-12', status: 'Paid' },
  { id: 'INV-004', date: '2026-03-12', customer: 'Mega Corp', amount: '$23,890', dueDate: '2026-03-27', status: 'Overdue' },
  { id: 'INV-005', date: '2026-03-11', customer: 'StartupXYZ', amount: '$5,430', dueDate: '2026-04-10', status: 'Pending' },
  { id: 'INV-006', date: '2026-03-10', customer: 'Enterprise Solutions', amount: '$34,560', dueDate: '2026-04-09', status: 'Paid' },
  { id: 'INV-007', date: '2026-03-09', customer: 'Innovation Labs', amount: '$9,870', dueDate: '2026-03-24', status: 'Overdue' },
  { id: 'INV-008', date: '2026-03-08', customer: 'Tech Ventures', amount: '$18,340', dueDate: '2026-04-07', status: 'Pending' },
  { id: 'INV-009', date: '2026-03-07', customer: 'Digital Agency', amount: '$7,650', dueDate: '2026-04-06', status: 'Paid' },
  { id: 'INV-010', date: '2026-03-06', customer: 'Cloud Systems', amount: '$21,450', dueDate: '2026-04-05', status: 'Paid' },
  { id: 'INV-011', date: '2026-03-05', customer: 'Data Corp', amount: '$11,230', dueDate: '2026-02-20', status: 'Overdue' },
  { id: 'INV-012', date: '2026-03-04', customer: 'Software Hub', amount: '$16,780', dueDate: '2026-04-03', status: 'Pending' },
];

const columns: Column[] = [
  { key: 'id', label: 'Invoice #', width: '120px' },
  { key: 'date', label: 'Date', width: '120px' },
  { key: 'customer', label: 'Customer' },
  { 
    key: 'amount', 
    label: 'Amount', 
    width: '150px',
    render: (value) => <span className="font-medium text-[#06D6A0]">{value}</span>
  },
  { key: 'dueDate', label: 'Due Date', width: '120px' },
  { 
    key: 'status', 
    label: 'Status', 
    width: '120px',
    render: (value) => <StatusBadge status={value} />
  },
];

export function Invoices() {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredInvoices = statusFilter === 'all' 
    ? invoices 
    : invoices.filter(inv => inv.status.toLowerCase() === statusFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoices"
        subtitle="Manage customer invoices and payments"
        showSearch
        searchPlaceholder="Search invoices, customers..."
        primaryAction={{
          label: 'Create Invoice',
          onClick: () => console.log('Create invoice'),
        }}
        secondaryActions={[
          {
            label: 'Import',
            onClick: () => console.log('Import'),
            variant: 'outline',
          },
          {
            label: 'Export',
            onClick: () => console.log('Export'),
            variant: 'outline',
          },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Invoiced"
          value="$185,520"
          change={12.5}
          changeLabel="vs last month"
          icon={DollarSign}
          trend="up"
          color="success"
        />
        <KPICard
          title="Paid Invoices"
          value="$109,870"
          icon={FileText}
          color="accent"
        />
        <KPICard
          title="Pending"
          value="$52,200"
          icon={Clock}
          color="warning"
        />
        <KPICard
          title="Overdue"
          value="$23,450"
          icon={AlertCircle}
          color="danger"
        />
      </div>

      <FilterBar>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Status:</span>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] rounded-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredInvoices}
        onView={(row) => console.log('View', row)}
        onEdit={(row) => console.log('Edit', row)}
        onDelete={(row) => console.log('Delete', row)}
      />
    </div>
  );
}
