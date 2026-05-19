import DashboardLayout from '../../layouts/DashboardLayout'

function PriceApprovals() {

  const requests = [
    {
      id: 1,
      product: 'Gaming Mouse',
      oldPrice: 1200,
      newPrice: 1000,
      reason: 'Old stock discount'
    }
  ]
    return (
    <DashboardLayout role="admin">

      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Price Approval Requests
        </h1>

        <p className="text-gray-500 mt-1">
          Approve or reject inventory price changes
        </p>
 </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Product</th>
              <th className="text-left p-4">Old Price</th>
              <th className="text-left p-4">New Price</th>
              <th className="text-left p-4">Reason</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

          <tbody>

  {requests.map((request) => (
    <tr
      key={request.id}
      className="border-t border-gray-200"
    >

      {/* Product */}
      <td className="p-4">
        {request.product}
      </td>

      {/* Old Price */}
      <td className="p-4">
        ₱{request.oldPrice}
      </td>

      {/* New Price */}
      <td className="p-4">
        ₱{request.newPrice}
      </td>

      {/* Reason */}
      <td className="p-4">
        {request.reason}
      </td>

      {/* Actions */}
      <td className="p-4 flex gap-2">

        <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
          Approve
        </button>

        <button className="bg-red-600 text-white px-4 py-2 rounded-lg">
          Reject
        </button>

      </td>

    </tr>
  ))}

</tbody>
        </table>

      </div>

    </DashboardLayout>
  )}

export default PriceApprovals
