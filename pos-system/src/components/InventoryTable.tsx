// Inventory table component
function InventoryTable() {

  // Temporary inventory data
  const inventoryData = [
    {
      id: 1,
      product: 'Gaming Keyboard',
      version: 'V2',
      quantity: 20,
      status: 'New Stock',
      price: '₱1,500'
    },
    {
      id: 2,
      product: 'Gaming Mouse',
      version: 'V1',
      quantity: 8,
      status: 'Old Stock',
      price: '₱800'
    },
    {
      id: 3,
      product: 'Monitor',
      version: 'V3',
      quantity: 3,
      status: 'Low Stock',
      price: '₱7,500'
    }
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

      {/* Table Header */}
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">
          Inventory List
        </h2>
      </div>

      {/* Table */}
      <table className="w-full">

        <thead className="bg-gray-100">
          <tr>

            <th className="text-left p-4">
              Product
            </th>

            <th className="text-left p-4">
              Version
            </th>

            <th className="text-left p-4">
              Quantity
            </th>

            <th className="text-left p-4">
              Status
            </th>

            <th className="text-left p-4">
              Price
            </th>

          </tr>
        </thead>

        <tbody>

          {inventoryData.map((item) => (
            <tr
              key={item.id}
              className="border-t border-gray-200 hover:bg-gray-50"
            >

              <td className="p-4">
                {item.product}
              </td>

              <td className="p-4">
                {item.version}
              </td>

              <td className="p-4">
                {item.quantity}
              </td>

              <td className="p-4">
                {item.status}
              </td>

              <td className="p-4 font-semibold">
                {item.price}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default InventoryTable