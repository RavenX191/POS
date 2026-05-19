import DashboardLayout from '../../layouts/DashboardLayout'
import DashboardCard from '../../components/DashboardCard'

// Inventory staff dashboard
function Dashboard() {

  return (
    <DashboardLayout role="inventoryStaff">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Inventory Staff Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Manage inventory and stock updates
        </p>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <DashboardCard
          title="Total Products"
          value="500"
        />

        <DashboardCard
          title="Low Stocks"
          value="8"
        />

        <DashboardCard
          title="Old Stocks"
          value="32"
        />

      </div>

    </DashboardLayout>
  )
}

export default Dashboard