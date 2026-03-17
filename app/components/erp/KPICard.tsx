import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../ui/card';

interface KPICardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'accent';
}

export function KPICard({ 
  title, 
  value, 
  change, 
  changeLabel, 
  icon: Icon, 
  trend = 'neutral',
  color = 'primary' 
}: KPICardProps) {
  const colorClasses = {
    primary: 'bg-[#0B132B] text-white',
    success: 'bg-[#06D6A0] text-white',
    warning: 'bg-[#FFD166] text-[#0B132B]',
    danger: 'bg-[#EF476F] text-white',
    accent: 'bg-[#5BC0BE] text-white',
  };

  const trendColor = {
    up: 'text-[#06D6A0]',
    down: 'text-[#EF476F]',
    neutral: 'text-[#6E7491]',
  };

  return (
    <Card className="p-6 rounded-[14px] border border-border/50 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <h3 className="text-2xl font-semibold mb-3">{value}</h3>
          {change !== undefined && (
            <div className={`flex items-center gap-1 text-sm ${trendColor[trend]}`}>
              {trend === 'up' && <TrendingUp className="w-4 h-4" />}
              {trend === 'down' && <TrendingDown className="w-4 h-4" />}
              <span>
                {change > 0 ? '+' : ''}{change}%
              </span>
              {changeLabel && <span className="text-muted-foreground ml-1">{changeLabel}</span>}
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}
