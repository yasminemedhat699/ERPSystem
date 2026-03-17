import { PageHeader, FilterBar } from '../../components/erp/PageHeader';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { KPICard } from '../../components/erp/KPICard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Users, UserCheck, UserX, DollarSign } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { useState } from 'react';

const employees = [
  { id: 'EMP-001', name: 'John Smith', position: 'Software Engineer', department: 'Technology', email: 'john.smith@company.com', phone: '+1 234-567-8901', salary: '$95,000', status: 'Active' },
  { id: 'EMP-002', name: 'Sarah Johnson', position: 'Marketing Manager', department: 'Marketing', email: 'sarah.j@company.com', phone: '+1 234-567-8902', salary: '$85,000', status: 'Active' },
  { id: 'EMP-003', name: 'Michael Brown', position: 'Accountant', department: 'Finance', email: 'michael.b@company.com', phone: '+1 234-567-8903', salary: '$72,000', status: 'Active' },
  { id: 'EMP-004', name: 'Emily Davis', position: 'HR Specialist', department: 'Human Resources', email: 'emily.d@company.com', phone: '+1 234-567-8904', salary: '$68,000', status: 'Active' },
  { id: 'EMP-005', name: 'David Wilson', position: 'Sales Representative', department: 'Sales', email: 'david.w@company.com', phone: '+1 234-567-8905', salary: '$62,000', status: 'Active' },
  { id: 'EMP-006', name: 'Lisa Anderson', position: 'Product Manager', department: 'Product', email: 'lisa.a@company.com', phone: '+1 234-567-8906', salary: '$98,000', status: 'Active' },
  { id: 'EMP-007', name: 'James Taylor', position: 'DevOps Engineer', department: 'Technology', email: 'james.t@company.com', phone: '+1 234-567-8907', salary: '$92,000', status: 'Active' },
  { id: 'EMP-008', name: 'Jennifer Martinez', position: 'Customer Support', department: 'Support', email: 'jennifer.m@company.com', phone: '+1 234-567-8908', salary: '$48,000', status: 'Active' },
  { id: 'EMP-009', name: 'Robert Garcia', position: 'Data Analyst', department: 'Technology', email: 'robert.g@company.com', phone: '+1 234-567-8909', salary: '$78,000', status: 'Active' },
  { id: 'EMP-010', name: 'Michelle Lee', position: 'Designer', department: 'Design', email: 'michelle.l@company.com', phone: '+1 234-567-8910', salary: '$75,000', status: 'Active' },
  { id: 'EMP-011', name: 'William Chen', position: 'Operations Manager', department: 'Operations', email: 'william.c@company.com', phone: '+1 234-567-8911', salary: '$88,000', status: 'Active' },
  { id: 'EMP-012', name: 'Amanda White', position: 'Legal Counsel', department: 'Legal', email: 'amanda.w@company.com', phone: '+1 234-567-8912', salary: '$105,000', status: 'Active' },
];

const columns: Column[] = [
  { key: 'id', label: 'Employee ID', width: '120px' },
  { key: 'name', label: 'Name', width: '180px' },
  { key: 'position', label: 'Position' },
  { key: 'department', label: 'Department', width: '150px' },
  { key: 'email', label: 'Email', width: '220px' },
  { key: 'phone', label: 'Phone', width: '150px' },
  { 
    key: 'salary', 
    label: 'Salary', 
    width: '120px',
    render: (value) => <span className="font-medium">{value}</span>
  },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

export function Employees() {
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const filteredEmployees = departmentFilter === 'all' 
    ? employees 
    : employees.filter(emp => emp.department.toLowerCase() === departmentFilter);

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const totalPayroll = employees.reduce((sum, e) => sum + parseFloat(e.salary.replace(/[$,]/g, '')), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Directory"
        subtitle="Manage employee information and records"
        showSearch
        searchPlaceholder="Search employees..."
        primaryAction={{
          label: 'Add Employee',
          onClick: () => console.log('Add employee'),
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
          title="Total Employees"
          value={totalEmployees.toString()}
          change={8.3}
          changeLabel="vs last month"
          icon={Users}
          trend="up"
          color="primary"
        />
        <KPICard
          title="Active Employees"
          value={activeEmployees.toString()}
          icon={UserCheck}
          color="success"
        />
        <KPICard
          title="Departments"
          value="9"
          icon={Users}
          color="accent"
        />
        <KPICard
          title="Monthly Payroll"
          value={`$${totalPayroll.toLocaleString()}`}
          icon={DollarSign}
          color="warning"
        />
      </div>

      <FilterBar>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Department:</span>
          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-[200px] rounded-[12px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="human resources">Human Resources</SelectItem>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="product">Product</SelectItem>
              <SelectItem value="support">Support</SelectItem>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
              <SelectItem value="legal">Legal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredEmployees}
        onView={(row) => console.log('View', row)}
        onEdit={(row) => console.log('Edit', row)}
        onDelete={(row) => console.log('Delete', row)}
      />
    </div>
  );
}
