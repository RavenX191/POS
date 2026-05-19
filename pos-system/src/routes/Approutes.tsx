import { Routes, Route } from 'react-router-dom'

// Shared Pages
import Login from '../pages/Login'

// Administrator Pages
import AdminDashboard from '../users/administrator/Dashboard'
import AdminReports from '../users/administrator/Reports'

// Inventory Staff Pages
import StaffDashboard from '../users/inventoryStaff/Dashboard'
import StaffPOS from '../users/inventoryStaff/POS'

// Technician Pages
import TechnicianDashboard from '../users/technician/Dashboard'
import TechnicianDefectiveItems from '../users/technician/DefectiveItems'

import AdminInventory from '../users/administrator/Inventory'
import AdminPriceApprovals from '../users/administrator/PriceApprovals'
// Application Routes
function AppRoutes() {

  return (
    <Routes>

      {/* Login */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* Admin */}
      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/reports"
        element={<AdminReports />}
      />
      <Route
         path="/admin/inventory"
          element={<AdminInventory />}
      />

      <Route
        path="/admin/price-approvals"
        element={<AdminPriceApprovals />}
      />

      {/* Staff */}
      <Route
        path="/staff/dashboard"
        element={<StaffDashboard />}
      />

      <Route
        path="/staff/pos"
        element={<StaffPOS />}
      />

      {/* Technician */}
      <Route
        path="/technician/dashboard"
        element={<TechnicianDashboard />}
      />

      <Route
        path="/technician/defective-items"
        element={<TechnicianDefectiveItems />}
      />

    </Routes>
  )
}

export default AppRoutes