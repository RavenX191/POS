import DashboardLayout from '../../layouts/DashboardLayout'

// Price request page
function PriceRequests() {

  return (
    <DashboardLayout role="inventoryStaff">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Price Change Requests
        </h1>

        <p className="text-gray-500 mt-1">
          Submit product price adjustment requests
        </p>

      </div>

      {/* Request Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-3xl">

        <form className="flex flex-col gap-5">

          {/* Product Name */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              className="w-full border border-gray-300 rounded-lg p-3"
            />

          </div>

          {/* Current Price */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Current Price
            </label>

            <input
              type="number"
              placeholder="Enter current price"
              className="w-full border border-gray-300 rounded-lg p-3"
            />

          </div>

          {/* Requested Price */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Requested Price
            </label>

            <input
              type="number"
              placeholder="Enter requested price"
              className="w-full border border-gray-300 rounded-lg p-3"
            />

          </div>

          {/* Reason */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Reason
            </label>

            <textarea
              placeholder="Explain reason for price change"
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-3"
            />

          </div>

          {/* Submit */}
          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl">

            Submit Request

          </button>

        </form>

      </div>

    </DashboardLayout>
  )
}

export default PriceRequests