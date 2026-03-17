import { PageHeader, FilterBar } from '../../components/erp/PageHeader';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { KPICard } from '../../components/erp/KPICard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { ShoppingBag, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

const purchaseOrders = [
  { id: 'PO-001', date: '2026-03-15', vendor: 'Office Supplies Co', amount: '$3,450', deliveryDate: '2026-03-22', items: 15, status: 'Pending' },
  { id: 'PO-002', date: '2026-03-14', vendor: 'Tech Equipment Inc', amount: '$12,890', deliveryDate: '2026-03-21', items: 8, status: 'Approved' },
  { id: 'PO-003', date: '2026-03-13', vendor: 'Furniture Warehouse', amount: '$8,560', deliveryDate: '2026-03-20', items: 12, status: 'Completed' },
  { id: 'PO-004', date: '2026-03-12', vendor: 'IT Solutions Ltd', amount: '$25,670', deliveryDate: '2026-03-28', items: 20, status: 'Approved' },
  { id: 'PO-005', date: '2026-03-11', vendor: 'Print Services Pro', amount: '$1,230', deliveryDate: '2026-03-18', items: 5, status: 'Completed' },
  { id: 'PO-006', date: '2026-03-10', vendor: 'Industrial Supplies', amount: '$15,890', deliveryDate: '2026-03-25', items: 30, status: 'Pending' },
  { id: 'PO-007', date: '2026-03-09', vendor: 'Tech Equipment Inc', amount: '$9,450', deliveryDate: '2026-03-19', items: 6, status: 'Cancelled' },
  { id: 'PO-008', date: '2026-03-08', vendor: 'Office Supplies Co', amount: '$4,120', deliveryDate: '2026-03-17', items: 18, status: 'Completed' },
];

const columns: Column[] = [
  { key: 'id', label: 'PO Number', width: '120px' },
  { key: 'date', label: 'Date', width: '120px' },
  { key: 'vendor', label: 'Vendor' },
  { 
    key: 'amount', 
    label: 'Amount', 
    width: '120px',
    render: (value) => <span className="font-medium">{value}</span>
  },
  { key: 'deliveryDate', label: 'Delivery Date', width: '140px' },
  { key: 'items', label: 'Items', width: '80px' },
  { 
    key: 'status', 
    label: 'Status', 
    width: '120px',
    render: (value) => <StatusBadge status={value} />
  },
];

export function PurchaseOrders() {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredPOs = statusFilter === 'all' 
    ? purchaseOrders 
    : purchaseOrders.filter(po => po.status.toLowerCase() === statusFilter);

  const totalPOs = purchaseOrders.length;
  const pendingPOs = purchaseOrders.filter(po => po.status === 'Pending').length;
  const approvedPOs = purchaseOrders.filter(po => po.status === 'Approved').length;
  const completedPOs = purchaseOrders.filter(po => po.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Purchase Orders"
        subtitle="Manage purchase orders and supplier transactions"
        showSearch
        searchPlaceholder="Search purchase orders..."
        primaryAction={{
          label: 'Create Purchase Order',
          onClick: () => console.log('Create PO'),
        }}
        secondaryActions={[
          {
            label: 'Export',
            onClick: () => console.log('Export'),
            variant: 'outline',
          },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total POs"
          value={totalPOs.toString()}
          icon={ShoppingBag}
          color="primary"
        />
        <KPICard
          title="Pending"
          value={pendingPOs.toString()}
          icon={Clock}
          color="warning"
        />
        <KPICard
          title="Approved"
          value={approvedPOs.toString()}
          icon={CheckCircle}
          color="accent"
        />
        <KPICard
          title="Completed"
          value={completedPOs.toString()}
          icon={CheckCircle}
          color="success"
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
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredPOs}
        onView={(row) => console.log('View', row)}
        onEdit={(row) => console.log('Edit', row)}
        onDelete={(row) => console.log('Delete', row)}
      />
    </div>
  );
}
