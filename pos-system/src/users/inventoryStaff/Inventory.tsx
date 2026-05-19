import DashboardLayout from '../../layouts/DashboardLayout'
import InventoryTable from '../../components/InventoryTable'

// Inventory Staff Inventory Page
function Inventory() {

  return (
    <DashboardLayout role="inventoryStaff">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            Inventory Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage product inventory and stock levels
          </p>

        </div>

        {/* Add Product */}
        <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl">

          Add Product

        </button>

      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 rounded-lg p-3"
          />

          {/* Status Filter */}
          <select className="border border-gray-300 rounded-lg p-3">

            <option>All Status</option>
            <option>New Stock</option>
            <option>Old Stock</option>
            <option>Defective</option>

          </select>

          {/* Category Filter */}
          <select className="border border-gray-300 rounded-lg p-3">

            <option>All Categories</option>
            <option>Keyboard</option>
            <option>Mouse</option>
            <option>Monitor</option>

          </select>

        </div>

      </div>

      {/* Inventory Table */}
      <InventoryTable />

    </DashboardLayout>
  )
}

export default Inventory