import { Outlet } from 'react-router-dom'

import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function DashboardLayout() {
  return (
    <div className="min-h-screen w-full bg-slate-50 md:flex">

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">

        <Header />

        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout