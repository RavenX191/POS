import DashboardLayout from '../../layouts/DashboardLayout'

// Repair status page
function RepairStatus() {

  // Temporary repair data
  const repairs = [
    {
      id: 1,
      item: 'Gaming Mouse',
      issue: 'Broken Sensor',
      status: 'Pending Repair',
      technician: 'Ian'
    },
    {
      id: 2,
      item: 'Monitor',
      issue: 'Screen Flickering',
      status: 'Repair Completed',
      technician: 'James'
    }
  ]

  return (
    <DashboardLayout role="technician">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Repair Status
        </h1>

        <p className="text-gray-500 mt-1">
          Track ongoing and completed repairs
        </p>

      </div>

      {/* Repair Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

        <table className="w-full">

          {/* Header */}
          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                Product
              </th>

              <th className="text-left p-4">
                Issue
              </th>

              <th className="text-left p-4">
                Status
              </th>

              <th className="text-left p-4">
                Technician
              </th>

            </tr>

          </thead>

          {/* Body */}
          <tbody>

            {repairs.map((repair) => (
              <tr
                key={repair.id}
                className="border-t border-gray-200 hover:bg-gray-50"
              >

                <td className="p-4">
                  {repair.item}
                </td>

                <td className="p-4">
                  {repair.issue}
                </td>

                <td className="p-4">
                  {repair.status}
                </td>

                <td className="p-4">
                  {repair.technician}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  )
}

export default RepairStatus