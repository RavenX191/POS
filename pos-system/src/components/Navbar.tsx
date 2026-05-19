import { Bell, Search } from 'lucide-react'

// Navbar props
type NavbarProps = {
  role: string
}

// Shared navbar
function Navbar({ role }: NavbarProps) {

  // Role labels
  const roleText = {
    admin: 'Administrator',
    inventoryStaff: 'Inventory Staff',
    technician: 'Technician'
  }

  // Welcome messages
  const welcomeText = {
    admin: 'Manage inventory, reports, and approvals',
    inventoryStaff: 'Manage inventory and stock updates',
    technician: 'Monitor defective items and repairs'
  }

  // Current Date
  const currentDate = new Date().toLocaleDateString(
    'en-PH',
    {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
  )

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm px-6 py-4">

      {/* Top Navbar Container */}
      <div className="flex items-center justify-between">

        {/* LEFT SECTION */}
        <div>

          {/* Page Title */}
          <h1 className="text-3xl font-bold text-gray-800">

            {role === 'admin' && 'Administrator Dashboard'}
            {role === 'inventoryStaff' && 'Inventory Staff Dashboard'}
            {role === 'technician' && 'Technician Dashboard'}

          </h1>

          {/* Welcome Text */}
          <p className="text-gray-500 mt-1">

            {welcomeText[role as keyof typeof welcomeText]}

          </p>

        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-5">

          {/* Search Bar */}
          <div className="relative hidden md:block">

            <Search
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="border border-gray-300 rounded-xl pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition">

            <Bell
              size={22}
              className="text-gray-700"
            />

            {/* Notification Badge */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>

          </button>

          {/* User Information */}
          <div className="flex items-center gap-3">

            {/* User Text */}
            <div className="text-right hidden sm:block">

              <p className="font-semibold text-gray-800">

                {roleText[role as keyof typeof roleText]}

              </p>

              <p className="text-sm text-gray-500">

                {currentDate}

              </p>

            </div>

            {/* Profile Circle */}
            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-md">

              {role.charAt(0).toUpperCase()}

            </div>

          </div>

        </div>

      </div>

    </header>
  )
}

export default Navbar