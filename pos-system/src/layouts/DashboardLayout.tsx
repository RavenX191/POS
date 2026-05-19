import type { ReactNode } from 'react'

import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

// Dashboard layout props
type DashboardLayoutProps = {
  children: ReactNode
  role: string
}

// Shared dashboard layout
function DashboardLayout({
  children,
  role
}: DashboardLayoutProps) {

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar role={role} />

      {/* Main Content */}
      <div className="flex flex-col flex-1">

        {/* Navbar */}
        <Navbar role={role} />

        {/* Page Content */}
        <main className="p-6 overflow-y-auto">

          {children}

        </main>

      </div>

    </div>
  )
}

export default DashboardLayout