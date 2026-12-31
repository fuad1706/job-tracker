import type { Application } from "../../types/application";
import StatusBadge from "../ui/StatusBadge";
import { Trash2, Pencil } from "lucide-react";

interface ApplicationTableProps {
  applications: Application[];
  totalApplications: number;
  onDelete: (id: string) => void;
  onEdit: (application: Application) => void;
  showActions?: boolean
}

function ApplicationTable({
  applications,
  totalApplications,
  onDelete,
  onEdit,
  showActions = true,
}: ApplicationTableProps) {
  if (applications.length === 0) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 text-center sm:p-10">
      <h3 className="font-semibold text-slate-800">
        {totalApplications === 0
          ? 'No applications yet'
          : 'No matching applications'}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {totalApplications === 0
          ? 'Start by adding your first job application.'
          : 'Try changing your search term or status filter.'}
      </p>
    </div>
  );
}

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 p-4 sm:p-5">
        <div>
          <h3 className="font-semibold text-slate-800">Recent Applications</h3>

          <p className="mt-1 text-sm text-slate-500">
            Your latest job applications
          </p>
        </div>
      </div>

      

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-4 font-medium">Company</th>
              <th className="px-5 py-4 font-medium">Position</th>
              <th className="px-5 py-4 font-medium">Location</th>
              <th className="px-5 py-4 font-medium">Date Applied</th>
              <th className="px-5 py-4 font-medium">Status</th>
             {showActions && (<th className="px-6 py-4 font-medium">Actions</th>)} 
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {applications.map((application) => (
              <tr key={application.id} className="transition hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-800">
                  {application.company}
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {application.position}
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {application.location}
                </td>

                <td className="px-5 py-4 text-sm text-slate-500">
                  {application.appliedDate}
                </td>

                <td className="px-5 py-4">
                  <StatusBadge status={application.status} />
                </td>

                {showActions &&(<td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(application)}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      title="Edit application"
                      aria-label={`Edit ${application.company} application`}
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(application.id)}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      title="Delete application"
                      aria-label={`Delete ${application.company} application`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ApplicationTable;
