import DashboardLayout from '../../layouts/DashboardLayout'

// Technician defective items page
function DefectiveItems() {

  return (
    <DashboardLayout role="technician">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Defective Items
        </h1>

        <p className="text-gray-500 mt-1">
          Track and update repair statuses
        </p>

      </div>

      {/* Defective Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                Item
              </th>

              <th className="text-left p-4">
                Defect Reason
              </th>

              <th className="text-left p-4">
                Repair Status
              </th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-t border-gray-200">

              <td className="p-4">
                Gaming Mouse
              </td>

              <td className="p-4">
                Broken Sensor
              </td>

              <td className="p-4">
                Pending Repair
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  )
}

export default DefectiveItems