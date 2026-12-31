
import { useState, useEffect } from 'react'

import ApplicationForm from '../components/applications/ApplicationForm'
import ApplicationTable from '../components/applications/ApplicationTable'

import Toast from '../components/ui/Toast'
import { useToast } from '../hooks/useToast'

import { useApplications } from '../context/ApplicationContext'
import type { Application } from '../types/application'

function Applications() {
  const [currentPage, setCurrentPage] = useState(1)
  const applicationsPerPage = 5

  const {
    applications,
    loading,
    error,
    addApplication,
    deleteApplication,
    updateApplication,
  } = useApplications()

  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [errorMessage, setErrorMessage] = useState('')
  const { toast, showToast, hideToast } = useToast()

  // Reset pagination when search or filter changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, statusFilter])

  // Search and filter applications
  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      application.position
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' ||
      application.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredApplications.length / applicationsPerPage
  )

  const startIndex = (currentPage - 1) * applicationsPerPage

  const paginatedApplications = filteredApplications.slice(
    startIndex,
    startIndex + applicationsPerPage
  )

  // Select application for editing
  const handleEditApplication = (application: Application) => {
    setSelectedApplication(application)
    setErrorMessage('')
  }

  // Add or update application
 const handleSubmitApplication = async (
  application: Application
) => {
  try {
    setErrorMessage('')

    if (selectedApplication) {
      await updateApplication(application)

      showToast(
        'Application updated successfully!',
        'success'
      )

      setSelectedApplication(null)
    } else {
      await addApplication(application)

      showToast(
        'Application added successfully!',
        'success'
      )

      setCurrentPage(1)
    }
  } catch (error) {
    console.error('Failed to save application:', error)

    showToast(
      'Unable to save application. Please try again.',
      'error'
    )

    throw error
  }
}

  // Delete application
  const handleDeleteApplication = async (id: string) => {
  try {
    setErrorMessage('')

    await deleteApplication(id)

    showToast(
      'Application deleted successfully!',
      'success'
    )

    const remainingApplications = filteredApplications.length - 1

    const newTotalPages = Math.ceil(
      remainingApplications / applicationsPerPage
    )

    if (currentPage > newTotalPages) {
      setCurrentPage(Math.max(1, newTotalPages))
    }
  } catch (error) {
    console.error('Failed to delete application:', error)

    showToast(
      'Unable to delete application. Please try again.',
      'error'
    )
  }
}

  // Display loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-slate-500">
          Loading applications...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}

      {/* Page Heading */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Applications
        </h1>

        <p className="mt-1 text-slate-500">
          Track and manage all your job applications.
        </p>
      </div>
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      {/* Application Form */}
      <section className="w-full min-w-0">
        <ApplicationForm
          key={selectedApplication?.id ?? "new"}
          initialApplication={selectedApplication ?? undefined}
          onSubmit={handleSubmitApplication}
        />
      </section>

      {/* Search and Filter */}
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:gap-4">
        <input
          type="text"
          placeholder="Search by company or position..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 sm:flex-1"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 sm:w-auto"
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Applications Table */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Your Applications ({filteredApplications.length})
        </h2>

        {!error && (
          <ApplicationTable
            applications={paginatedApplications}
            totalApplications={applications.length}
            onDelete={handleDeleteApplication}
            onEdit={handleEditApplication}
          />
        )}
      </section>

      {/* Pagination */}
      {filteredApplications.length > 0 && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Showing {startIndex + 1} to{" "}
            {Math.min(
              startIndex + applicationsPerPage,
              filteredApplications.length,
            )}{" "}
            of {filteredApplications.length} applications
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((previous) => previous - 1)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="flex items-center px-2 text-sm text-slate-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((previous) => previous + 1)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications
