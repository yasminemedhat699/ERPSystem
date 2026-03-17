import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

export interface Column {
  key: string;
  label: string;
  width?: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  actions?: boolean;
  onView?: (row: any) => void;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
}

export function DataTable({ columns, data, actions = true, onView, onEdit, onDelete }: DataTableProps) {
  return (
    <div className="rounded-[14px] border border-border/50 bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            {columns.map((column) => (
              <TableHead key={column.key} style={{ width: column.width }}>
                {column.label}
              </TableHead>
            ))}
            {actions && <TableHead className="w-[80px]">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-8 text-muted-foreground">
                No data available
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => (
              <TableRow key={index} className="hover:bg-muted/30">
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </TableCell>
                ))}
                {actions && (
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {onView && (
                          <DropdownMenuItem onClick={() => onView(row)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </DropdownMenuItem>
                        )}
                        {onEdit && (
                          <DropdownMenuItem onClick={() => onEdit(row)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                        )}
                        {onDelete && (
                          <DropdownMenuItem onClick={() => onDelete(row)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const statusConfig: Record<string, { color: string; bg: string }> = {
    active: { color: 'text-[#06D6A0]', bg: 'bg-[#06D6A0]/10' },
    pending: { color: 'text-[#FFD166]', bg: 'bg-[#FFD166]/10' },
    completed: { color: 'text-[#06D6A0]', bg: 'bg-[#06D6A0]/10' },
    cancelled: { color: 'text-[#EF476F]', bg: 'bg-[#EF476F]/10' },
    draft: { color: 'text-[#6E7491]', bg: 'bg-[#6E7491]/10' },
    paid: { color: 'text-[#06D6A0]', bg: 'bg-[#06D6A0]/10' },
    unpaid: { color: 'text-[#EF476F]', bg: 'bg-[#EF476F]/10' },
    overdue: { color: 'text-[#EF476F]', bg: 'bg-[#EF476F]/10' },
    approved: { color: 'text-[#06D6A0]', bg: 'bg-[#06D6A0]/10' },
    rejected: { color: 'text-[#EF476F]', bg: 'bg-[#EF476F]/10' },
  };

  const config = statusConfig[status.toLowerCase()] || { color: 'text-[#6E7491]', bg: 'bg-[#6E7491]/10' };

  return (
    <Badge className={`${config.bg} ${config.color} border-0`} variant="outline">
      {status}
    </Badge>
  );
}
