import { PageHeader, FilterBar } from '../../components/erp/PageHeader';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useState } from 'react';

const accounts = [
  { code: '1000', name: 'Cash on Hand', type: 'Asset', category: 'Current Assets', balance: '$125,450', status: 'Active' },
  { code: '1010', name: 'Bank Account - Main', type: 'Asset', category: 'Current Assets', balance: '$456,320', status: 'Active' },
  { code: '1020', name: 'Accounts Receivable', type: 'Asset', category: 'Current Assets', balance: '$123,450', status: 'Active' },
  { code: '1100', name: 'Inventory', type: 'Asset', category: 'Current Assets', balance: '$234,890', status: 'Active' },
  { code: '1200', name: 'Prepaid Expenses', type: 'Asset', category: 'Current Assets', balance: '$12,340', status: 'Active' },
  { code: '1500', name: 'Equipment', type: 'Asset', category: 'Fixed Assets', balance: '$567,000', status: 'Active' },
  { code: '1510', name: 'Vehicles', type: 'Asset', category: 'Fixed Assets', balance: '$145,000', status: 'Active' },
  { code: '1520', name: 'Buildings', type: 'Asset', category: 'Fixed Assets', balance: '$1,250,000', status: 'Active' },
  { code: '1600', name: 'Accumulated Depreciation', type: 'Asset', category: 'Fixed Assets', balance: '-$189,450', status: 'Active' },
  { code: '2000', name: 'Accounts Payable', type: 'Liability', category: 'Current Liabilities', balance: '$67,890', status: 'Active' },
  { code: '2010', name: 'Credit Card Payable', type: 'Liability', category: 'Current Liabilities', balance: '$23,450', status: 'Active' },
  { code: '2100', name: 'Salaries Payable', type: 'Liability', category: 'Current Liabilities', balance: '$45,000', status: 'Active' },
  { code: '2200', name: 'Tax Payable', type: 'Liability', category: 'Current Liabilities', balance: '$45,670', status: 'Active' },
  { code: '2500', name: 'Long-term Loan', type: 'Liability', category: 'Long-term Liabilities', balance: '$450,000', status: 'Active' },
  { code: '3000', name: 'Owner\'s Equity', type: 'Equity', category: 'Equity', balance: '$2,000,000', status: 'Active' },
  { code: '3100', name: 'Retained Earnings', type: 'Equity', category: 'Equity', balance: '$456,320', status: 'Active' },
  { code: '4000', name: 'Sales Revenue', type: 'Revenue', category: 'Operating Revenue', balance: '$788,000', status: 'Active' },
  { code: '4100', name: 'Service Revenue', type: 'Revenue', category: 'Operating Revenue', balance: '$234,500', status: 'Active' },
  { code: '4200', name: 'Interest Income', type: 'Revenue', category: 'Non-operating Revenue', balance: '$12,450', status: 'Active' },
  { code: '5000', name: 'Cost of Goods Sold', type: 'Expense', category: 'Direct Costs', balance: '$345,670', status: 'Active' },
  { code: '6000', name: 'Salaries Expense', type: 'Expense', category: 'Operating Expenses', balance: '$234,500', status: 'Active' },
  { code: '6100', name: 'Rent Expense', type: 'Expense', category: 'Operating Expenses', balance: '$48,000', status: 'Active' },
  { code: '6200', name: 'Utilities Expense', type: 'Expense', category: 'Operating Expenses', balance: '$12,340', status: 'Active' },
  { code: '6300', name: 'Marketing Expense', type: 'Expense', category: 'Operating Expenses', balance: '$45,670', status: 'Active' },
  { code: '6400', name: 'Insurance Expense', type: 'Expense', category: 'Operating Expenses', balance: '$23,450', status: 'Active' },
];

const columns: Column[] = [
  { key: 'code', label: 'Account Code', width: '120px' },
  { key: 'name', label: 'Account Name' },
  { key: 'type', label: 'Type', width: '120px' },
  { key: 'category', label: 'Category', width: '200px' },
  { 
    key: 'balance', 
    label: 'Balance', 
    width: '150px',
    render: (value) => <span className="font-medium">{value}</span>
  },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

export function ChartOfAccounts() {
  const [accountType, setAccountType] = useState('all');

  const filteredAccounts = accountType === 'all' 
    ? accounts 
    : accounts.filter(acc => acc.type.toLowerCase() === accountType);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Chart of Accounts"
        subtitle="Manage your company's chart of accounts"
        showSearch
        searchPlaceholder="Search accounts..."
        primaryAction={{
          label: 'Add Account',
          onClick: () => console.log('Add account'),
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

      <FilterBar>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Account Type:</span>
          <Select value={accountType} onValueChange={setAccountType}>
            <SelectTrigger className="w-[180px] rounded-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="asset">Asset</SelectItem>
              <SelectItem value="liability">Liability</SelectItem>
              <SelectItem value="equity">Equity</SelectItem>
              <SelectItem value="revenue">Revenue</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredAccounts}
        onView={(row) => console.log('View', row)}
        onEdit={(row) => console.log('Edit', row)}
        onDelete={(row) => console.log('Delete', row)}
      />
    </div>
  );
}
