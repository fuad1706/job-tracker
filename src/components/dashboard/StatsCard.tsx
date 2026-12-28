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
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`rounded-lg p-3 ${iconBg}`}>
          <Icon size={21} className={iconColor} />
        </div>

      </div>

      <h3 className="mt-4 text-3xl font-bold text-slate-800">
        {value}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>

    </div>
  )
}

export default StatsCard