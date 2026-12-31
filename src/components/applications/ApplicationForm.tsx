
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Application } from '../../types/application'

interface ApplicationFormProps {
  onSubmit: (application: Application) => Promise<void>
  initialApplication?: Application
}

function ApplicationForm({
  onSubmit,
  initialApplication,
}: ApplicationFormProps) {

  const [formData, setFormData] = useState({
    company: initialApplication?.company ?? '',
    position: initialApplication?.position ?? '',
    location: initialApplication?.location ?? '',
    jobType: initialApplication?.jobType ?? 'Full-time',
    appliedDate:
      initialApplication?.appliedDate ??
      new Date().toISOString().split('T')[0],
    status: initialApplication?.status ?? 'Applied',
    notes: initialApplication?.notes ?? '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const resetForm = () => {
    setFormData({
      company: '',
      position: '',
      location: '',
      jobType: 'Full-time',
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Applied',
      notes: '',
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const requiredFields = [
  { value: formData.company, label: 'Company name' },
  { value: formData.position, label: 'Job position' },
  { value: formData.location, label: 'Location' },
]

const emptyField = requiredFields.find(
  (field) => !field.value.trim()
)

if (emptyField) {
  setErrorMessage(`${emptyField.label} is required.`)
  return
}

const today = new Date()
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
)
  .toISOString()
  .split('T')[0]

if (formData.appliedDate > localToday) {
  setErrorMessage('Application date cannot be in the future.')
  return
}


    if (isSubmitting) return

    setIsSubmitting(true)
    setErrorMessage('')

    const updatedApplication: Application = {
  id: initialApplication?.id ?? crypto.randomUUID(),
  ...formData,
  company: formData.company.trim(),
  position: formData.position.trim(),
  location: formData.location.trim(),
  notes: formData.notes.trim(),
}
    try {
      await onSubmit(updatedApplication)

      resetForm()
    } catch (error) {
      console.error('Application submission failed:', error)

      setErrorMessage(
        'Unable to save application. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >

      {/* Form Heading */}
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          {initialApplication
            ? 'Edit Application'
            : 'Add New Application'}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Enter the details of the job you applied for.
        </p>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      {/* Company Name */}
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Company Name
        </label>

        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="e.g. Google"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Job Position */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Job Position
        </label>

        <input
          type="text"
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder="e.g. Frontend Developer"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Location */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Location
        </label>

        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Lagos, Nigeria"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Job Type */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Job Type
        </label>

        <select
          name="jobType"
          value={formData.jobType}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
        >
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Remote">Remote</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      {/* Application Date */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Application Date
        </label>

        <input
          type="date"
          name="appliedDate"
          value={formData.appliedDate}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
        />
      </div>

      {/* Application Status */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Application Status
        </label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Notes */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Notes
        </label>

        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add additional information..."
          rows={4}
          className="w-full min-w-0 resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting
          ? 'Saving...'
          : initialApplication
            ? 'Update Application'
            : 'Save Application'}
      </button>

    </form>
  )
}

export default ApplicationForm
