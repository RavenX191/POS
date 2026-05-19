import DashboardLayout from '../../layouts/DashboardLayout'
import DashboardCard from '../../components/DashboardCard'

// Technician dashboard
function Dashboard() {

  return (
    <DashboardLayout role="technician">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Technician Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Monitor and repair defective products
        </p>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <DashboardCard
          title="Pending Repairs"
          value="7"
        />

        <DashboardCard
          title="Completed Repairs"
          value="15"
        />

        <DashboardCard
          title="Defective Reports"
          value="12"
        />

      </div>

    </DashboardLayout>
  )
}

export default Dashboard