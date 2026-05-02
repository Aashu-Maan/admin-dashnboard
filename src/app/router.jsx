import { DashboardLayout } from '../layouts/dashboardlayout'
import { Routes, Route } from 'react-router-dom'  
import ProtectedRoutes from '../components/ProtectedRoutes'
import { DashboardPage } from '../features/dashboard/dashboardpage'
import { UsersPage } from '../features/users/userspage'
import { ReportsPage } from '../features/reportspage'   
export function Router() {
    return (
<Routes>
      <Route element={<ProtectedRoutes />}>
     
      </Route>
       <Route element={<DashboardLayout />}>
      <Route path="/dashboard" element={<DashboardPage />} />
     
      <Route path="/users" element={<UsersPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      </Route>
      </Routes>
    )
}