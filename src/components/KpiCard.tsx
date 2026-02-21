import { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 1 | 2 | 3 | 4;
  subtitle?: string;
}

const colorClasses = {
  1: "bg-kpi-1/10 text-kpi-1",
  2: "bg-kpi-2/10 text-kpi-2",
  3: "bg-kpi-3/10 text-kpi-3",
  4: "bg-kpi-4/10 text-kpi-4",
};

export default function KpiCard({ title, value, icon: Icon, color, subtitle }: KpiCardProps) {
  return (
    <div className="kpi-card">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${colorClasses[color]}`}>
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>
      <p className="text-2xl font-display font-bold text-foreground">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
    </div>
  );
}
