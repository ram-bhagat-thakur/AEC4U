import { Navigate } from 'react-router-dom'

function AdminProtectedRoute({ children }) {
  return localStorage.getItem('adminToken') ? children : <Navigate to="/admin/login" replace />
}

export default AdminProtectedRoute
