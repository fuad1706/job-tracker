
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { ChartPie } from 'lucide-react'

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
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800">
        Application Status
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Overview of your job application statuses
      </p>

      {applications.length === 0 ? (
        <div className="flex h-[300px] flex-col items-center justify-center text-center">
          <ChartPie size={40} className="mb-3 text-slate-300" />

          <h3 className="font-medium text-slate-700">No status data yet</h3>

          <p className="mt-2 max-w-xs text-sm text-slate-500">
            Add your first job application to see how your applications are
            progressing.
          </p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              outerRadius="65%"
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
            <Legend
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ fontSize: "12px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default ApplicationStatusChart
