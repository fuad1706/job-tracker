
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

import type { Application } from '../../types/application'

interface ApplicationStatusChartProps {
  applications: Application[]
}

const COLORS = {
  Applied: '#3B82F6',
  Interview: '#F59E0B',
  Offer: '#10B981',
  Rejected: '#EF4444',
}

function ApplicationStatusChart({
  applications,
}: ApplicationStatusChartProps) {
  const chartData = [
    {
      name: 'Applied',
      value: applications.filter(
        (application) => application.status === 'Applied'
      ).length,
    },
    {
      name: 'Interview',
      value: applications.filter(
        (application) => application.status === 'Interview'
      ).length,
    },
    {
      name: 'Offer',
      value: applications.filter(
        (application) => application.status === 'Offer'
      ).length,
    },
    {
      name: 'Rejected',
      value: applications.filter(
        (application) => application.status === 'Rejected'
      ).length,
    },
  ]

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-800">
        Application Status
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Overview of your job application statuses
      </p>

      {applications.length === 0 ? (
        <div className="flex h-[300px] items-center justify-center text-sm text-slate-500">
          No application data available yet.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              outerRadius={100}
              dataKey="value"
              nameKey="name"
              label
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[entry.name as keyof typeof COLORS]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default ApplicationStatusChart
