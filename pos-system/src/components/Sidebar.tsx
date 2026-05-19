import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

// Sidebar props
type SidebarProps = {
  role: string
}

// Shared sidebar
function Sidebar({ role }: SidebarProps) {
const navigate = useNavigate()
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-gray-700">

        <h1 className="text-2xl font-bold">
          POS SYSTEM
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          Inventory Management
        </p>

      </div>

      {/* Navigation */}
      <nav className="flex flex-col p-4 gap-2">

        {/* ADMIN LINKS */}
{role === 'admin' && (
  <>

    {/* Dashboard */}
    <Link
      to="/admin/dashboard"
      className="p-3 rounded-lg hover:bg-gray-800 transition"
    >
      Dashboard
    </Link>

    {/* Inventory */}
    <Link
      to="/admin/inventory"
      className="p-3 rounded-lg hover:bg-gray-800 transition"
    >
      Inventory
    </Link>

    {/* Reports */}
    <Link
      to="/admin/reports"
      className="p-3 rounded-lg hover:bg-gray-800 transition"
    >
      Reports
    </Link>

    {/* Price Approvals */}
    <Link
      to="/admin/price-approvals"
      className="p-3 rounded-lg hover:bg-gray-800 transition"
    >
      Price Approvals
    </Link>

  </>
)}

        {/* INVENTORY STAFF LINKS */}
        {role === 'inventoryStaff' && (
          <>

            <Link
              to="/staff/dashboard"
              className="p-3 rounded-lg hover:bg-gray-800 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/staff/pos"
              className="p-3 rounded-lg hover:bg-gray-800 transition"
            >
              POS
            </Link>

          </>
        )}

        {/* TECHNICIAN LINKS */}
        {role === 'technician' && (
          <>

            <Link
              to="/technician/dashboard"
              className="p-3 rounded-lg hover:bg-gray-800 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/technician/defective-items"
              className="p-3 rounded-lg hover:bg-gray-800 transition"
            >
              Defective Items
            </Link>

          </>
        )}

      </nav>

      {/* Logout */}
      <div className="mt-auto p-4 border-t border-gray-700">

        <button
  onClick={() => {

    // Remove fake session
    localStorage.removeItem('role')

    // Redirect to login page
    navigate('/')

  }}
  className="w-full bg-red-600 hover:bg-red-700 transition p-3 rounded-lg"
>
  Logout
</button>

      </div>

    </aside>
  )
}

export default Sidebar