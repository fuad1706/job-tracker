export type ApplicationStatus =
  | 'Applied'
  | 'Interview'
  | 'Offer'
  | 'Rejected'

export interface Application {
  id: string
  company: string
  position: string
  location: string
  jobType: string
  appliedDate: string
  status: ApplicationStatus
  notes: string
}