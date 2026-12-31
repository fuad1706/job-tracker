
import { useApplications } from '../context/ApplicationContext'

import ApplicationStatusChart from '../components/analytics/ApplicationStatusChart'
import ApplicationActivityChart from '../components/analytics/ApplicationActivityChart'
import ApplicationConversionStats from '../components/analytics/ApplicationConversionStats'

import {
  BriefcaseBusiness,
  CalendarCheck,
  CircleCheck,
  XCircle,
} from 'lucide-react'

import StatsCard from '../components/dashboard/StatsCard'
import ApplicationTable from '../components/applications/ApplicationTable'

function Dashboard() {
  const { applications, loading, error } = useApplications()

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-slate-500">
          Loading your dashboard...
        </p>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <h2 className="font-semibold text-red-700">
          Unable to load dashboard
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      </div>
    )
  }

  // Calculate application statistics
  const totalApplications = applications.length

  const totalInterviews = applications.filter(
    (application) => application.status === 'Interview'
  ).length

  const totalOffers = applications.filter(
    (application) => application.status === 'Offer'
  ).length

  const totalRejections = applications.filter(
    (application) => application.status === 'Rejected'
  ).length

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div>
        <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening with your job search.
        </p>
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 sm:gap-5">

        <StatsCard
          title="Total Applications"
          value={totalApplications}
          description="Jobs you've applied for"
          icon={BriefcaseBusiness}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
        />

        <StatsCard
          title="Interviews"
          value={totalInterviews}
          description="Interviews scheduled"
          icon={CalendarCheck}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />

        <StatsCard
          title="Offers"
          value={totalOffers}
          description="Job offers received"
          icon={CircleCheck}
          iconColor="text-green-600"
          iconBg="bg-green-50"
        />

        <StatsCard
          title="Rejections"
          value={totalRejections}
          description="Applications unsuccessful"
          icon={XCircle}
          iconColor="text-red-600"
          iconBg="bg-red-50"
        />

      </div>

      {/* Analytics charts */}
      <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">

        <ApplicationStatusChart
          applications={applications}
        />

        <ApplicationActivityChart
          applications={applications}
        />

      </div>

      {/* Conversion statistics */}
      <ApplicationConversionStats
        applications={applications}
      />

      {/* Recent applications */}
      <div className="min-w-0 space-y-4">

        <h2 className="text-lg font-semibold text-slate-800">
          Recent Applications
        </h2>

        <ApplicationTable
          applications={applications.slice(0, 5)}
          totalApplications={applications.length}
          onDelete={() => {}}
          onEdit={() => {}}
          showActions={false}
        />

      </div>

    </div>
  )
}

export default Dashboard
