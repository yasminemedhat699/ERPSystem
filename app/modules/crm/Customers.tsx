import { PageHeader, FilterBar } from '../../components/erp/PageHeader';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { KPICard } from '../../components/erp/KPICard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Users, DollarSign, TrendingUp, Star } from 'lucide-react';
import { useState } from 'react';

const customers = [
  { id: 'CUST-001', name: 'Acme Corporation', contact: 'Jane Smith', email: 'jane@acme.com', phone: '+1 555-0101', totalSales: '$125,450', lastOrder: '2026-03-15', status: 'Active', tier: 'Premium' },
  { id: 'CUST-002', name: 'TechStart Inc', contact: 'Bob Johnson', email: 'bob@techstart.com', phone: '+1 555-0102', totalSales: '$87,200', lastOrder: '2026-03-14', status: 'Active', tier: 'Standard' },
  { id: 'CUST-003', name: 'Global Industries', contact: 'Alice Brown', email: 'alice@global.com', phone: '+1 555-0103', totalSales: '$156,780', lastOrder: '2026-03-13', status: 'Active', tier: 'Premium' },
  { id: 'CUST-004', name: 'Mega Corp', contact: 'Tom Wilson', email: 'tom@megacorp.com', phone: '+1 555-0104', totalSales: '$234,560', lastOrder: '2026-03-12', status: 'Active', tier: 'Enterprise' },
  { id: 'CUST-005', name: 'StartupXYZ', contact: 'Emma Davis', email: 'emma@startupxyz.com', phone: '+1 555-0105', totalSales: '$45,320', lastOrder: '2026-03-11', status: 'Active', tier: 'Standard' },
  { id: 'CUST-006', name: 'Enterprise Solutions', contact: 'Mike Taylor', email: 'mike@entsol.com', phone: '+1 555-0106', totalSales: '$345,670', lastOrder: '2026-03-10', status: 'Active', tier: 'Enterprise' },
  { id: 'CUST-007', name: 'Innovation Labs', contact: 'Sarah Lee', email: 'sarah@innovationlabs.com', phone: '+1 555-0107', totalSales: '$98,450', lastOrder: '2026-03-09', status: 'Active', tier: 'Premium' },
  { id: 'CUST-008', name: 'Tech Ventures', contact: 'Chris Martin', email: 'chris@techventures.com', phone: '+1 555-0108', totalSales: '$67,890', lastOrder: '2026-03-08', status: 'Active', tier: 'Standard' },
  { id: 'CUST-009', name: 'Digital Agency', contact: 'Lisa White', email: 'lisa@digitalagency.com', phone: '+1 555-0109', totalSales: '$54,320', lastOrder: '2026-03-07', status: 'Active', tier: 'Standard' },
  { id: 'CUST-010', name: 'Cloud Systems', contact: 'David Chen', email: 'david@cloudsystems.com', phone: '+1 555-0110', totalSales: '$189,450', lastOrder: '2026-03-06', status: 'Active', tier: 'Premium' },
];

const columns: Column[] = [
  { key: 'id', label: 'Customer ID', width: '120px' },
  { key: 'name', label: 'Company Name', width: '200px' },
  { key: 'contact', label: 'Contact Person', width: '150px' },
  { key: 'email', label: 'Email', width: '200px' },
  { key: 'phone', label: 'Phone', width: '140px' },
  { 
    key: 'totalSales', 
    label: 'Total Sales', 
    width: '120px',
    render: (value) => <span className="font-medium text-[#06D6A0]">{value}</span>
  },
  { key: 'lastOrder', label: 'Last Order', width: '120px' },
  { 
    key: 'tier', 
    label: 'Tier', 
    width: '100px',
    render: (value) => {
      const colors: Record<string, string> = {
        Enterprise: 'bg-[#3A86FF]/10 text-[#3A86FF]',
        Premium: 'bg-[#5BC0BE]/10 text-[#5BC0BE]',
        Standard: 'bg-[#6E7491]/10 text-[#6E7491]',
      };
      return (
        <span className={`px-2 py-1 rounded-md text-xs font-medium ${colors[value]}`}>
          {value}
        </span>
      );
    }
  },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

export function Customers() {
  const [tierFilter, setTierFilter] = useState('all');

  const filteredCustomers = tierFilter === 'all' 
    ? customers 
    : customers.filter(c => c.tier.toLowerCase() === tierFilter);

  const totalCustomers = customers.length;
  const totalRevenue = customers.reduce((sum, c) => sum + parseFloat(c.totalSales.replace(/[$,]/g, '')), 0);
  const premiumCustomers = customers.filter(c => c.tier === 'Premium' || c.tier === 'Enterprise').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        subtitle="Manage customer relationships and sales data"
        showSearch
        searchPlaceholder="Search customers..."
        primaryAction={{
          label: 'Add Customer',
          onClick: () => console.log('Add customer'),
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
          title="Total Customers"
          value={totalCustomers.toString()}
          change={15.3}
          changeLabel="vs last month"
          icon={Users}
          trend="up"
          color="primary"
        />
        <KPICard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          change={12.8}
          changeLabel="vs last month"
          icon={DollarSign}
          trend="up"
          color="success"
        />
        <KPICard
          title="Premium & Enterprise"
          value={premiumCustomers.toString()}
          icon={Star}
          color="accent"
        />
        <KPICard
          title="Avg. Customer Value"
          value={`$${Math.round(totalRevenue / totalCustomers).toLocaleString()}`}
          change={8.2}
          changeLabel="vs last month"
          icon={TrendingUp}
          trend="up"
          color="warning"
        />
      </div>

      <FilterBar>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Tier:</span>
          <Select value={tierFilter} onValueChange={setTierFilter}>
            <SelectTrigger className="w-[180px] rounded-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tiers</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
              <SelectItem value="standard">Standard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredCustomers}
        onView={(row) => console.log('View', row)}
        onEdit={(row) => console.log('Edit', row)}
        onDelete={(row) => console.log('Delete', row)}
      />
    </div>
  );
}
