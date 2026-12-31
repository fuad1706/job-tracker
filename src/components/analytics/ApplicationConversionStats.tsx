
import type { Application } from '../../types/application'

interface ApplicationConversionStatsProps {
  applications: Application[]
}

function ApplicationConversionStats({
  applications,
}: ApplicationConversionStatsProps) {
  const totalApplications = applications.length

  const totalInterviews = applications.filter(
    (application) => application.status === 'Interview'
  ).length

  const totalOffers = applications.filter(
    (application) => application.status === 'Offer'
  ).length

  const interviewRate =
    totalApplications === 0
      ? 0
      : (totalInterviews / totalApplications) * 100

  const offerRate =
    totalApplications === 0
      ? 0
      : (totalOffers / totalApplications) * 100

  if (totalApplications === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-center sm:p-8">
        <h3 className="font-semibold text-slate-800">
          No conversion data yet
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Add job applications to start tracking your interview
          and offer rates.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">

      {/* Interview Rate */}
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <p className="text-sm font-medium text-slate-500">
          Interview Rate
        </p>

        <h3 className="mt-3 text-2xl font-bold text-blue-600 sm:text-3xl">
          {interviewRate.toFixed(1)}%
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          {totalInterviews} out of {totalApplications} applications
        </p>
      </div>

      {/* Offer Rate */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm font-medium text-slate-500">
          Offer Rate
        </p>

        <h3 className="mt-3 text-3xl font-bold text-emerald-600">
          {offerRate.toFixed(1)}%
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          {totalOffers} out of {totalApplications} applications
        </p>
      </div>

    </div>
  )
}

export default ApplicationConversionStats
