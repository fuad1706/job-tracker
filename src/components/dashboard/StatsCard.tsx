import type { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: number
  description: string
  icon: LucideIcon
  iconColor: string
  iconBg: string
}

function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBg,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className={`rounded-lg p-2.5 sm:p-3 ${iconBg}`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-slate-800 sm:text-3xl">
        {value}
      </h3>

      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}

export default StatsCard