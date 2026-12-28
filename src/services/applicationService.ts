
import { supabase } from '../lib/supabaseClient'
import type { Application } from '../types/application'

interface ApplicationRow {
  id: string
  user_id: string
  company: string
  position: string
  location: string | null
  job_type: string
  applied_date: string
  status: Application['status']
  notes: string | null
  created_at: string
}

// Convert Supabase database format to our React format
function formatApplication(row: ApplicationRow): Application {
  return {
    id: row.id,
    company: row.company,
    position: row.position,
    location: row.location ?? '',
    jobType: row.job_type,
    appliedDate: row.applied_date,
    status: row.status,
    notes: row.notes ?? '',
  }
}

// 1. Fetch applications
export async function getApplications(): Promise<Application[]> {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error

  return (data as ApplicationRow[]).map(formatApplication)
}

// 2. Add an application
export async function addApplicationToDatabase(
  application: Omit<Application, 'id'>
): Promise<Application> {
  const { data: userData, error: userError } =
    await supabase.auth.getUser()

  if (userError) throw userError

  if (!userData.user) {
    throw new Error('You must be logged in to add an application.')
  }

  const { data, error } = await supabase
    .from('applications')
    .insert({
      user_id: userData.user.id,
      company: application.company,
      position: application.position,
      location: application.location || null,
      job_type: application.jobType,
      applied_date: application.appliedDate,
      status: application.status,
      notes: application.notes || null,
    })
    .select()
    .single()

  if (error) throw error

  return formatApplication(data as ApplicationRow)
}

// 3. Update an application
export async function updateApplicationInDatabase(
  application: Application
): Promise<Application> {
  const { data, error } = await supabase
    .from('applications')
    .update({
      company: application.company,
      position: application.position,
      location: application.location || null,
      job_type: application.jobType,
      applied_date: application.appliedDate,
      status: application.status,
      notes: application.notes || null,
    })
    .eq('id', application.id)
    .select()
    .single()

  if (error) throw error

  return formatApplication(data as ApplicationRow)
}

// 4. Delete an application
export async function deleteApplicationFromDatabase(
  id: string
): Promise<void> {
  const { error } = await supabase
    .from('applications')
    .delete()
    .eq('id', id)

  if (error) throw error
}
