import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  unit?: string;
  label: string;
  bgClass: string;
  iconClass: string;
  badge?: string;
}

const StatCard = ({ icon: Icon, value, unit, label, bgClass, iconClass, badge }: StatCardProps) => {
  return (
    <div className={`relative rounded-xl p-5 ${bgClass}`}>
      {badge && (
        <span className="absolute top-4 right-4 flex items-center gap-1 text-xs font-semibold text-primary">
          <span>📈</span> {badge}
        </span>
      )}
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${iconClass}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex items-baseline gap-0.5">
        <span className="text-3xl font-bold text-foreground">{value}</span>
        {unit && <span className="text-lg font-medium text-muted-foreground">{unit}</span>}
      </div>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
};

export default StatCard;
