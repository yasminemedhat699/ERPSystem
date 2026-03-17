import { PageHeader, FilterBar } from '../../components/erp/PageHeader';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { KPICard } from '../../components/erp/KPICard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Package, TrendingDown, AlertTriangle, DollarSign } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { useState } from 'react';

const products = [
  { sku: 'PRD-001', name: 'Laptop Computer', category: 'Electronics', stock: 45, reorderLevel: 20, unitPrice: '$899', value: '$40,455', status: 'Active' },
  { sku: 'PRD-002', name: 'Office Desk', category: 'Furniture', stock: 12, reorderLevel: 15, unitPrice: '$349', value: '$4,188', status: 'Low Stock' },
  { sku: 'PRD-003', name: 'Wireless Mouse', category: 'Electronics', stock: 156, reorderLevel: 50, unitPrice: '$29', value: '$4,524', status: 'Active' },
  { sku: 'PRD-004', name: 'Ergonomic Chair', category: 'Furniture', stock: 28, reorderLevel: 10, unitPrice: '$449', value: '$12,572', status: 'Active' },
  { sku: 'PRD-005', name: 'Monitor 27"', category: 'Electronics', stock: 34, reorderLevel: 15, unitPrice: '$299', value: '$10,166', status: 'Active' },
  { sku: 'PRD-006', name: 'Keyboard Mechanical', category: 'Electronics', stock: 8, reorderLevel: 25, unitPrice: '$129', value: '$1,032', status: 'Low Stock' },
  { sku: 'PRD-007', name: 'Printer Laser', category: 'Electronics', stock: 0, reorderLevel: 5, unitPrice: '$599', value: '$0', status: 'Out of Stock' },
  { sku: 'PRD-008', name: 'Paper A4 (Box)', category: 'Supplies', stock: 234, reorderLevel: 100, unitPrice: '$45', value: '$10,530', status: 'Active' },
  { sku: 'PRD-009', name: 'Pen Blue (Pack)', category: 'Supplies', stock: 89, reorderLevel: 50, unitPrice: '$12', value: '$1,068', status: 'Active' },
  { sku: 'PRD-010', name: 'Notebook A5', category: 'Supplies', stock: 145, reorderLevel: 75, unitPrice: '$8', value: '$1,160', status: 'Active' },
  { sku: 'PRD-011', name: 'Filing Cabinet', category: 'Furniture', stock: 7, reorderLevel: 8, unitPrice: '$279', value: '$1,953', status: 'Low Stock' },
  { sku: 'PRD-012', name: 'Whiteboard 4x6', category: 'Supplies', stock: 18, reorderLevel: 10, unitPrice: '$189', value: '$3,402', status: 'Active' },
];

const columns: Column[] = [
  { key: 'sku', label: 'SKU', width: '120px' },
  { key: 'name', label: 'Product Name' },
  { key: 'category', label: 'Category', width: '150px' },
  { 
    key: 'stock', 
    label: 'Stock', 
    width: '100px',
    render: (value, row) => (
      <span className={value <= row.reorderLevel ? 'text-[#EF476F] font-medium' : ''}>
        {value}
      </span>
    )
  },
  { key: 'reorderLevel', label: 'Reorder Level', width: '120px' },
  { key: 'unitPrice', label: 'Unit Price', width: '120px' },
  { 
    key: 'value', 
    label: 'Total Value', 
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

export function Products() {
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredProducts = categoryFilter === 'all' 
    ? products 
    : products.filter(p => p.category.toLowerCase() === categoryFilter);

  const totalProducts = products.length;
  const lowStock = products.filter(p => p.stock <= p.reorderLevel && p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;
  const totalValue = products.reduce((sum, p) => sum + parseFloat(p.value.replace(/[$,]/g, '')), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        subtitle="Manage your inventory and product catalog"
        showSearch
        searchPlaceholder="Search products, SKU..."
        primaryAction={{
          label: 'Add Product',
          onClick: () => console.log('Add product'),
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
          title="Total Products"
          value={totalProducts.toString()}
          icon={Package}
          color="primary"
        />
        <KPICard
          title="Inventory Value"
          value={`$${totalValue.toLocaleString()}`}
          icon={DollarSign}
          color="success"
        />
        <KPICard
          title="Low Stock"
          value={lowStock.toString()}
          icon={TrendingDown}
          color="warning"
        />
        <KPICard
          title="Out of Stock"
          value={outOfStock.toString()}
          icon={AlertTriangle}
          color="danger"
        />
      </div>

      <FilterBar>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Category:</span>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px] rounded-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="furniture">Furniture</SelectItem>
              <SelectItem value="supplies">Supplies</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredProducts}
        onView={(row) => console.log('View', row)}
        onEdit={(row) => console.log('Edit', row)}
        onDelete={(row) => console.log('Delete', row)}
      />
    </div>
  );
}
