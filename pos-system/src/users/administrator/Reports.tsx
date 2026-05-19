import DashboardLayout from '../../layouts/DashboardLayout'

// Administrator reports page
function Reports() {

  return (
    <DashboardLayout role="admin">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Reports
        </h1>

        <p className="text-gray-500 mt-1">
          Generate sales and inventory reports
        </p>

      </div>

      {/* Reports Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

        {/* Date Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <input
            type="date"
            className="border border-gray-300 rounded-lg p-3"
          />

          <input
            type="date"
            className="border border-gray-300 rounded-lg p-3"
          />

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white rounded-lg p-3">
            Generate Report
          </button>

        </div>

        {/* Export Buttons */}
        <div className="flex gap-4">

          <button className="bg-red-600 hover:bg-red-700 transition text-white px-6 py-3 rounded-lg">
            Generate PDF
          </button>

          <button className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-lg">
            Export CSV
          </button>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default Reports