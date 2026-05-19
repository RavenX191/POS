import DashboardLayout from '../../layouts/DashboardLayout'

// Repair history page
function RepairHistory() {

  return (
    <DashboardLayout role="technician">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Repair History
        </h1>

        <p className="text-gray-500 mt-1">
          View previous repair records
        </p>

      </div>

      {/* History Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">


        <div>

          <h2 className="font-bold text-lg">
            Monitor
          </h2>

          <p className="text-gray-500 mt-1">
            Screen flickering issue resolved
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Completed: May 18, 2026
          </p>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default RepairHistory