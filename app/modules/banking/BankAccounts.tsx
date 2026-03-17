import { PageHeader } from '../../components/erp/PageHeader';
import { Card } from '../../components/ui/card';
import { Landmark, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';

const bankAccounts = [
  { id: 'ACC-001', bank: 'Chase Bank', accountNumber: '****5678', type: 'Checking', balance: '$456,320', lastActivity: '2026-03-15', status: 'Active' },
  { id: 'ACC-002', bank: 'Bank of America', accountNumber: '****9012', type: 'Savings', balance: '$125,450', lastActivity: '2026-03-14', status: 'Active' },
  { id: 'ACC-003', bank: 'Wells Fargo', accountNumber: '****3456', type: 'Business', balance: '$234,890', lastActivity: '2026-03-15', status: 'Active' },
  { id: 'ACC-004', bank: 'Citibank', accountNumber: '****7890', type: 'Investment', balance: '$567,120', lastActivity: '2026-03-13', status: 'Active' },
];

const recentTransactions = [
  { date: '2026-03-15', description: 'Payment from Acme Corp', account: 'Chase ****5678', amount: '+$12,450', type: 'Credit', balance: '$456,320' },
  { date: '2026-03-15', description: 'Office Rent Payment', account: 'Chase ****5678', amount: '-$8,000', type: 'Debit', balance: '$443,870' },
  { date: '2026-03-14', description: 'Salary Transfer', account: 'Chase ****5678', amount: '-$45,000', type: 'Debit', balance: '$451,870' },
  { date: '2026-03-14', description: 'Invoice Payment INV-1234', account: 'Chase ****5678', amount: '+$8,200', type: 'Credit', balance: '$496,870' },
  { date: '2026-03-13', description: 'Interest Earned', account: 'BofA ****9012', amount: '+$342', type: 'Credit', balance: '$125,450' },
  { date: '2026-03-13', description: 'Supplier Payment', account: 'Wells Fargo ****3456', amount: '-$15,670', type: 'Debit', balance: '$234,890' },
];

const accountColumns: Column[] = [
  { key: 'id', label: 'Account ID', width: '100px' },
  { key: 'bank', label: 'Bank Name', width: '180px' },
  { key: 'accountNumber', label: 'Account Number', width: '150px' },
  { key: 'type', label: 'Type', width: '120px' },
  { 
    key: 'balance', 
    label: 'Balance', 
    width: '150px',
    render: (value) => <span className="font-medium text-[#06D6A0]">{value}</span>
  },
  { key: 'lastActivity', label: 'Last Activity', width: '120px' },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

const transactionColumns: Column[] = [
  { key: 'date', label: 'Date', width: '120px' },
  { key: 'description', label: 'Description' },
  { key: 'account', label: 'Account', width: '150px' },
  { 
    key: 'amount', 
    label: 'Amount', 
    width: '120px',
    render: (value, row) => (
      <div className="flex items-center gap-1">
        {row.type === 'Credit' ? (
          <ArrowUpRight className="w-4 h-4 text-[#06D6A0]" />
        ) : (
          <ArrowDownRight className="w-4 h-4 text-[#EF476F]" />
        )}
        <span className={`font-medium ${row.type === 'Credit' ? 'text-[#06D6A0]' : 'text-[#EF476F]'}`}>
          {value}
        </span>
      </div>
    )
  },
  { 
    key: 'balance', 
    label: 'Balance', 
    width: '120px',
    render: (value) => <span className="text-muted-foreground">{value}</span>
  },
];

export function BankAccounts() {
  const totalBalance = bankAccounts.reduce((sum, acc) => sum + parseFloat(acc.balance.replace(/[$,]/g, '')), 0);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Bank Accounts"
        subtitle="Manage your bank accounts and transactions"
        primaryAction={{
          label: 'Add Account',
          onClick: () => console.log('Add account'),
        }}
        secondaryActions={[
          {
            label: 'Reconcile',
            onClick: () => console.log('Reconcile'),
            variant: 'outline',
          },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 rounded-[14px] border border-border/50 bg-gradient-to-br from-[#3A86FF] to-[#5BC0BE] text-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-white/80 mb-1">Total Balance</p>
              <h2 className="text-3xl font-semibold">${totalBalance.toLocaleString()}</h2>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <Landmark className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm text-white/80">Across {bankAccounts.length} accounts</p>
        </Card>

        <Card className="p-6 rounded-[14px] border border-border/50">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Inflow (30d)</p>
              <h3 className="text-2xl font-semibold">$234,560</h3>
            </div>
            <div className="p-3 bg-[#06D6A0]/10 rounded-xl">
              <TrendingUp className="w-5 h-5 text-[#06D6A0]" />
            </div>
          </div>
          <p className="text-sm text-[#06D6A0]">+12.5% vs last month</p>
        </Card>

        <Card className="p-6 rounded-[14px] border border-border/50">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Outflow (30d)</p>
              <h3 className="text-2xl font-semibold">$186,230</h3>
            </div>
            <div className="p-3 bg-[#EF476F]/10 rounded-xl">
              <TrendingDown className="w-5 h-5 text-[#EF476F]" />
            </div>
          </div>
          <p className="text-sm text-[#EF476F]">+8.3% vs last month</p>
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Bank Accounts</h3>
        <DataTable 
          columns={accountColumns} 
          data={bankAccounts}
          onView={(row) => console.log('View', row)}
          onEdit={(row) => console.log('Edit', row)}
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <DataTable 
          columns={transactionColumns} 
          data={recentTransactions}
          actions={false}
        />
      </div>
    </div>
  );
}
