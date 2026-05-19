import DashboardLayout from '../../layouts/DashboardLayout'
import DashboardCard from '../../components/DashboardCard'

// Administrator dashboard page
function Dashboard() {

  return (
    <DashboardLayout role="admin">

      {/* Page Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Administrator Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Manage inventory, reports, approvals, and users
        </p>

      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <DashboardCard
          title="Total Inventory"
          value="500"
        />

        <DashboardCard
          title="Defective Items"
          value="12"
        />

        <DashboardCard
          title="Pending Approvals"
          value="5"
        />

        <DashboardCard
          title="Total Sales"
          value="₱45,000"
        />

      </div>

    </DashboardLayout>
  )
}

export default Dashboard