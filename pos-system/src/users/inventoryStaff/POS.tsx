import DashboardLayout from '../../layouts/DashboardLayout'

// POS page for inventory staff
function POS() {

  return (
    <DashboardLayout role="inventoryStaff">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          POS Sales
        </h1>

        <p className="text-gray-500 mt-1">
          Process customer purchases
        </p>

      </div>

      {/* POS Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Product Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">

          <input
            type="text"
            placeholder="Search products..."
            className="w-full border border-gray-300 rounded-lg p-3 mb-6"
          />

          {/* Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">

              <h3 className="font-bold text-lg">
                Gaming Keyboard
              </h3>

              <p className="text-gray-500">
                ₱1,500
              </p>

            </div>

          </div>

        </div>

        {/* Cart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

          <h2 className="text-2xl font-bold mb-4">
            Cart
          </h2>

          <p className="text-gray-500">
            No items yet
          </p>

          <button className="w-full bg-green-600 hover:bg-green-700 transition text-white p-4 rounded-xl mt-6">
            Checkout
          </button>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default POS