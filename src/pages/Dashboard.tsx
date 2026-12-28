import { useApplications } from "../context/ApplicationContext";
import ApplicationStatusChart from '../components/analytics/ApplicationStatusChart'
import ApplicationActivityChart from '../components/analytics/ApplicationActivityChart'
import ApplicationConversionStats from '../components/analytics/ApplicationConversionStats'

import {
  BriefcaseBusiness,
  CalendarCheck,
  CircleCheck,
  XCircle,
} from "lucide-react";



import StatsCard from "../components/dashboard/StatsCard";
import ApplicationTable from "../components/applications/ApplicationTable";

function Dashboard() {
  const { applications } = useApplications();

  const totalApplications = applications.length;

  const totalInterviews = applications.filter(
    (application) => application.status === "Interview",
  ).length;

  const totalOffers = applications.filter(
    (application) => application.status === "Offer",
  ).length;

  const totalRejections = applications.filter(
    (application) => application.status === "Rejected",
  ).length;
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>

        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening with your job search.
        </p>
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
  <ApplicationStatusChart applications={applications} />

  <ApplicationActivityChart applications={applications} />
  
</div>
<ApplicationConversionStats applications={applications} />
      </div>

      {/* Recent applications */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Applications
        </h2>

        <ApplicationTable
          applications={applications.slice(0, 5)}
          onDelete={() => {}}
          onEdit={() => {}}
        />
      </div>
    </div>
  );
}

export default Dashboard;
