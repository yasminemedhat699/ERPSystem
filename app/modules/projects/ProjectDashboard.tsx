import { KPICard } from '../../components/erp/KPICard';
import { DataTable, Column, StatusBadge } from '../../components/erp/DataTable';
import { Card } from '../../components/ui/card';
import { FolderKanban, CheckSquare, Clock, DollarSign, Users } from 'lucide-react';
import { Progress } from '../../components/ui/progress';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';

const projects = [
  { id: 'PRJ-001', name: 'Website Redesign', client: 'Acme Corp', progress: 75, budget: '$50,000', spent: '$37,500', deadline: '2026-04-30', status: 'Active', team: 5 },
  { id: 'PRJ-002', name: 'Mobile App Development', client: 'TechStart', progress: 45, budget: '$120,000', spent: '$54,000', deadline: '2026-06-15', status: 'Active', team: 8 },
  { id: 'PRJ-003', name: 'ERP Implementation', client: 'Global Industries', progress: 90, budget: '$250,000', spent: '$225,000', deadline: '2026-03-31', status: 'Active', team: 12 },
  { id: 'PRJ-004', name: 'Cloud Migration', client: 'Mega Corp', progress: 60, budget: '$180,000', spent: '$108,000', deadline: '2026-05-20', status: 'Active', team: 10 },
  { id: 'PRJ-005', name: 'Data Analytics Platform', client: 'StartupXYZ', progress: 30, budget: '$75,000', spent: '$22,500', deadline: '2026-07-10', status: 'Active', team: 6 },
  { id: 'PRJ-006', name: 'Security Audit', client: 'Enterprise Solutions', progress: 100, budget: '$45,000', spent: '$45,000', deadline: '2026-03-01', status: 'Completed', team: 4 },
];

const tasks = [
  { id: 'TSK-001', task: 'Design Homepage Mockups', project: 'Website Redesign', assignee: 'Sarah J.', priority: 'High', dueDate: '2026-03-20', status: 'Pending' },
  { id: 'TSK-002', task: 'Backend API Development', project: 'Mobile App', assignee: 'John S.', priority: 'High', dueDate: '2026-03-22', status: 'Active' },
  { id: 'TSK-003', task: 'Database Schema Design', project: 'ERP Implementation', assignee: 'Mike B.', priority: 'Medium', dueDate: '2026-03-18', status: 'Completed' },
  { id: 'TSK-004', task: 'User Testing', project: 'Website Redesign', assignee: 'Emily D.', priority: 'Medium', dueDate: '2026-03-25', status: 'Active' },
  { id: 'TSK-005', task: 'Cloud Infrastructure Setup', project: 'Cloud Migration', assignee: 'David W.', priority: 'High', dueDate: '2026-03-21', status: 'Active' },
];

const projectColumns: Column[] = [
  { key: 'id', label: 'Project ID', width: '100px' },
  { key: 'name', label: 'Project Name', width: '200px' },
  { key: 'client', label: 'Client', width: '150px' },
  { 
    key: 'progress', 
    label: 'Progress', 
    width: '150px',
    render: (value) => (
      <div className="flex items-center gap-2">
        <Progress value={value} className="h-2 w-20" />
        <span className="text-sm text-muted-foreground">{value}%</span>
      </div>
    )
  },
  { 
    key: 'budget', 
    label: 'Budget',
    render: (value, row) => (
      <div className="text-sm">
        <div className="font-medium">{value}</div>
        <div className="text-muted-foreground">Spent: {row.spent}</div>
      </div>
    )
  },
  { key: 'deadline', label: 'Deadline', width: '120px' },
  { 
    key: 'team', 
    label: 'Team', 
    width: '80px',
    render: (value) => (
      <div className="flex items-center gap-1">
        <Users className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm">{value}</span>
      </div>
    )
  },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

const taskColumns: Column[] = [
  { key: 'id', label: 'Task ID', width: '100px' },
  { key: 'task', label: 'Task Description', width: '250px' },
  { key: 'project', label: 'Project', width: '180px' },
  { key: 'assignee', label: 'Assignee', width: '120px' },
  { 
    key: 'priority', 
    label: 'Priority', 
    width: '100px',
    render: (value) => {
      const colors: Record<string, string> = {
        High: 'bg-[#EF476F]/10 text-[#EF476F]',
        Medium: 'bg-[#FFD166]/10 text-[#FFD166]',
        Low: 'bg-[#6E7491]/10 text-[#6E7491]',
      };
      return (
        <span className={`px-2 py-1 rounded-md text-xs font-medium ${colors[value]}`}>
          {value}
        </span>
      );
    }
  },
  { key: 'dueDate', label: 'Due Date', width: '120px' },
  { 
    key: 'status', 
    label: 'Status', 
    width: '100px',
    render: (value) => <StatusBadge status={value} />
  },
];

export function ProjectDashboard() {
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const totalBudget = projects.reduce((sum, p) => sum + parseFloat(p.budget.replace(/[$,]/g, '')), 0);
  const totalSpent = projects.reduce((sum, p) => sum + parseFloat(p.spent.replace(/[$,]/g, '')), 0);
  const activeTasks = tasks.filter(t => t.status === 'Active').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Project Dashboard</h1>
        <p className="text-muted-foreground">Track and manage all your projects</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Projects"
          value={totalProjects.toString()}
          icon={FolderKanban}
          color="primary"
        />
        <KPICard
          title="Active Projects"
          value={activeProjects.toString()}
          icon={CheckSquare}
          color="accent"
        />
        <KPICard
          title="Total Budget"
          value={`$${totalBudget.toLocaleString()}`}
          change={12.3}
          changeLabel="vs last quarter"
          icon={DollarSign}
          trend="up"
          color="success"
        />
        <KPICard
          title="Budget Utilization"
          value={`${Math.round((totalSpent / totalBudget) * 100)}%`}
          icon={Clock}
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Active Projects</h3>
          <DataTable 
            columns={projectColumns} 
            data={projects} 
            actions={false}
          />
        </Card>

        <Card className="p-6 rounded-[14px] border border-border/50">
          <h3 className="text-lg font-semibold mb-4">Project Status</h3>
          <div className="space-y-4">
            {projects.filter(p => p.status === 'Active').slice(0, 5).map((project) => (
              <div key={project.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{project.name}</p>
                    <p className="text-xs text-muted-foreground">{project.client}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Recent Tasks</h3>
        <DataTable columns={taskColumns} data={tasks} />
      </div>
    </div>
  );
}
