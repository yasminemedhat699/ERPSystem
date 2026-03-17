import { PageHeader } from '../../components/erp/PageHeader';
import { KPICard } from '../../components/erp/KPICard';
import { Card } from '../../components/ui/card';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { Users, Shield, Activity, Database } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Badge } from '../../components/ui/badge';

const users = [
  { id: 'USR-001', name: 'John Doe', email: 'john.doe@company.com', role: 'Administrator', lastLogin: '2026-03-15 10:30', status: 'Active' },
  { id: 'USR-002', name: 'Jane Smith', email: 'jane.smith@company.com', role: 'Accountant', lastLogin: '2026-03-15 09:45', status: 'Active' },
  { id: 'USR-003', name: 'Mike Johnson', email: 'mike.j@company.com', role: 'Sales Manager', lastLogin: '2026-03-14 16:20', status: 'Active' },
  { id: 'USR-004', name: 'Sarah Williams', email: 'sarah.w@company.com', role: 'HR Manager', lastLogin: '2026-03-15 08:15', status: 'Active' },
  { id: 'USR-005', name: 'David Brown', email: 'david.b@company.com', role: 'Viewer', lastLogin: '2026-03-13 14:30', status: 'Inactive' },
];

const auditLogs = [
  { id: 1, timestamp: '2026-03-15 10:35', user: 'John Doe', action: 'Created Invoice', module: 'Sales', details: 'INV-001' },
  { id: 2, timestamp: '2026-03-15 10:30', user: 'Jane Smith', action: 'Updated Account', module: 'Accounting', details: 'ACC-1200' },
  { id: 3, timestamp: '2026-03-15 09:45', user: 'Mike Johnson', action: 'Deleted Customer', module: 'CRM', details: 'CUST-045' },
  { id: 4, timestamp: '2026-03-15 09:20', user: 'Sarah Williams', action: 'Added Employee', module: 'HR', details: 'EMP-123' },
  { id: 5, timestamp: '2026-03-15 08:55', user: 'John Doe', action: 'Modified Settings', module: 'System', details: 'Tax Configuration' },
];

const userColumns: Column[] = [
  { key: 'id', label: 'User ID', width: '100px' },
  { key: 'name', label: 'Name', width: '180px' },
  { key: 'email', label: 'Email' },
  { 
    key: 'role', 
    label: 'Role', 
    width: '150px',
    render: (value) => {
      const colors: Record<string, string> = {
        Administrator: 'bg-[#EF476F]/10 text-[#EF476F]',
        Accountant: 'bg-[#3A86FF]/10 text-[#3A86FF]',
        'Sales Manager': 'bg-[#5BC0BE]/10 text-[#5BC0BE]',
        'HR Manager': 'bg-[#FFD166]/10 text-[#FFD166]',
        Viewer: 'bg-[#6E7491]/10 text-[#6E7491]',
      };
      return (
        <Badge className={`${colors[value]} border-0`} variant="outline">
          {value}
        </Badge>
      );
    }
  },
  { key: 'lastLogin', label: 'Last Login', width: '180px' },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

const auditColumns: Column[] = [
  { key: 'timestamp', label: 'Timestamp', width: '180px' },
  { key: 'user', label: 'User', width: '150px' },
  { key: 'action', label: 'Action', width: '180px' },
  { key: 'module', label: 'Module', width: '120px' },
  { key: 'details', label: 'Details' },
];

export function AdminPanel() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Panel"
        subtitle="System administration and user management"
        primaryAction={{
          label: 'Add User',
          onClick: () => console.log('Add user'),
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Users"
          value="42"
          change={5.3}
          changeLabel="vs last month"
          icon={Users}
          trend="up"
          color="primary"
        />
        <KPICard
          title="Active Sessions"
          value="28"
          icon={Activity}
          color="success"
        />
        <KPICard
          title="Roles Configured"
          value="12"
          icon={Shield}
          color="accent"
        />
        <KPICard
          title="Database Size"
          value="2.4 GB"
          icon={Database}
          color="warning"
        />
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="bg-muted/30 rounded-[12px] p-1">
          <TabsTrigger value="users" className="rounded-[10px]">Users</TabsTrigger>
          <TabsTrigger value="roles" className="rounded-[10px]">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="audit" className="rounded-[10px]">Audit Logs</TabsTrigger>
          <TabsTrigger value="system" className="rounded-[10px]">System Info</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-6">
          <DataTable
            columns={userColumns}
            data={users}
            onView={(row) => console.log('View', row)}
            onEdit={(row) => console.log('Edit', row)}
            onDelete={(row) => console.log('Delete', row)}
          />
        </TabsContent>

        <TabsContent value="roles" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Administrator', 'Manager', 'Accountant', 'Sales Rep', 'HR Staff', 'Viewer'].map((role) => (
              <Card key={role} className="p-6 rounded-[14px] border border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{role}</h3>
                  <Shield className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {role === 'Administrator' && 'Full system access and configuration'}
                  {role === 'Manager' && 'Department-level access and reporting'}
                  {role === 'Accountant' && 'Financial module access'}
                  {role === 'Sales Rep' && 'Sales and CRM module access'}
                  {role === 'HR Staff' && 'HR module access'}
                  {role === 'Viewer' && 'Read-only access to reports'}
                </p>
                <div className="flex gap-2">
                  <button className="text-xs text-primary hover:underline">Edit Permissions</button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="audit" className="mt-6">
          <DataTable
            columns={auditColumns}
            data={auditLogs}
            actions={false}
          />
        </TabsContent>

        <TabsContent value="system" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 rounded-[14px] border border-border/50">
              <h3 className="text-lg font-semibold mb-4">System Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Version</span>
                  <span className="text-sm font-medium">2.4.1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Database</span>
                  <span className="text-sm font-medium">PostgreSQL 14.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Server Uptime</span>
                  <span className="text-sm font-medium">45 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Last Backup</span>
                  <span className="text-sm font-medium">2026-03-15 02:00</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-[14px] border border-border/50">
              <h3 className="text-lg font-semibold mb-4">License Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Plan</span>
                  <span className="text-sm font-medium">Enterprise</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Users Licensed</span>
                  <span className="text-sm font-medium">100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Users Active</span>
                  <span className="text-sm font-medium">42</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Expiry Date</span>
                  <span className="text-sm font-medium">2027-03-15</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
