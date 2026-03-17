import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Plus, Filter, Download, Upload } from 'lucide-react';
import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  actions?: ReactNode;
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
  secondaryActions?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
    variant?: 'default' | 'outline' | 'ghost';
  }[];
}

export function PageHeader({
  title,
  subtitle,
  showSearch = false,
  searchPlaceholder = 'Search...',
  onSearch,
  actions,
  primaryAction,
  secondaryActions,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">{title}</h1>
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </div>
        {(primaryAction || actions) && (
          <div className="flex items-center gap-3">
            {secondaryActions?.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || 'outline'}
                onClick={action.onClick}
                className="rounded-[12px]"
              >
                {action.icon}
                {action.label}
              </Button>
            ))}
            {primaryAction && (
              <Button onClick={primaryAction.onClick} className="rounded-[12px]">
                {primaryAction.icon || <Plus className="w-4 h-4 mr-2" />}
                {primaryAction.label}
              </Button>
            )}
            {actions}
          </div>
        )}
      </div>
      {showSearch && (
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={searchPlaceholder}
            className="pl-10 rounded-[12px] bg-card border-border/50"
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

interface FilterBarProps {
  children: ReactNode;
}

export function FilterBar({ children }: FilterBarProps) {
  return (
    <div className="flex items-center gap-3 mb-6 p-4 bg-card rounded-[14px] border border-border/50">
      <Filter className="w-4 h-4 text-muted-foreground" />
      <div className="flex items-center gap-3 flex-1 flex-wrap">
        {children}
      </div>
    </div>
  );
}
