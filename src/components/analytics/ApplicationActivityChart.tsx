
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import type { Application } from '../../types/application'

interface ApplicationActivityChartProps {
  applications: Application[]
}

function ApplicationActivityChart({
  applications,
}: ApplicationActivityChartProps) {
  const monthlyData = applications.reduce((result, application) => {
    const date = new Date(`${application.appliedDate}T00:00:00`)

    const month = date.toLocaleString('en-US', {
      month: 'short',
      year: 'numeric',
    })

    const existingMonth = result.find((item) => item.month === month)

    if (existingMonth) {
      existingMonth.applications += 1
    } else {
      result.push({
        month,
        applications: 1,
      })
    }

    return result
  }, [] as { month: string; applications: number }[])

  monthlyData.sort(
    (a, b) =>
      new Date(a.month).getTime() - new Date(b.month).getTime()
  )

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-800">
        Application Activity
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Number of applications submitted each month
      </p>

      {applications.length === 0 ? (
        <div className="flex h-[300px] items-center justify-center text-sm text-slate-500">
          No application activity available yet.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="month" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar
              dataKey="applications"
              fill="#3B82F6"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default ApplicationActivityChart
