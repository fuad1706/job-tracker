type ApplicationStatus =
  | 'Applied'
  | 'Interview'
  | 'Offer'
  | 'Rejected'

interface StatusBadgeProps {
  status: ApplicationStatus
}

function StatusBadge({ status }: StatusBadgeProps) {

  const statusStyles: Record<ApplicationStatus, string> = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-purple-100 text-purple-700',
    Offer: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700',
  }

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge