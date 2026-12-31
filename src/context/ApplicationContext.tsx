
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import type { ReactNode } from 'react'
import type { Application } from '../types/application'

import { useAuth } from './AuthContext'

import {
  getApplications,
  addApplicationToDatabase,
  updateApplicationInDatabase,
  deleteApplicationFromDatabase,
} from '../services/applicationService'

interface ApplicationContextType {
  applications: Application[]
  loading: boolean
  error: string | null
  addApplication: (application: Application) => Promise<void>
  deleteApplication: (id: string) => Promise<void>
  updateApplication: (application: Application) => Promise<void>
}

const ApplicationContext = createContext<
  ApplicationContextType | undefined
>(undefined)

interface ApplicationProviderProps {
  children: ReactNode
}

export function ApplicationProvider({
  children,
}: ApplicationProviderProps) {
  const { user } = useAuth()

  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch applications when the authenticated user changes
  useEffect(() => {
    let active = true

    const fetchApplications = async () => {
      setLoading(true)
      setError(null)

      if (!user) {
        setApplications([])
        setError(null)
        setLoading(false)
         
        return
      }

      try {
  const data = await getApplications()

  if (active) {
    setApplications(data)
  }
} catch (error) {
  console.error('Failed to fetch applications:', error)

  if (active) {
    setError(
      'Unable to load your applications. Please refresh and try again.'
    )
  }
} finally {
  if (active) {
    setLoading(false)
  }
}
    }

    fetchApplications()

    return () => {
      active = false
    }
  }, [user?.id])

  // Add application
  const addApplication = async (application: Application) => {
    const savedApplication =
      await addApplicationToDatabase(application)

    setApplications((previousApplications) => [
      savedApplication,
      ...previousApplications,
    ])
  }

  // Delete application
  const deleteApplication = async (id: string) => {
    await deleteApplicationFromDatabase(id)

    setApplications((previousApplications) =>
      previousApplications.filter(
        (application) => application.id !== id
      )
    )
  }

  // Update application
  const updateApplication = async (application: Application) => {
    const updatedApplication =
      await updateApplicationInDatabase(application)

    setApplications((previousApplications) =>
      previousApplications.map((item) =>
        item.id === updatedApplication.id
          ? updatedApplication
          : item
      )
    )
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        loading,
        error,
        addApplication,
        deleteApplication,
        updateApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export function useApplications() {
  const context = useContext(ApplicationContext)

  if (!context) {
    throw new Error(
      'useApplications must be used within an ApplicationProvider'
    )
  }

  return context
}
