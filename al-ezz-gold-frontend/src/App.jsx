import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { useVisitorTracker } from './hooks/useVisitorTracker'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import BranchesPage from './pages/BranchesPage'
import CalculatorPage from './pages/CalculatorPage'
import PricesPage from './pages/PricesPage'
import ContactPage from './pages/ContactPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import ImageUploadPage from './pages/admin/ImageUploadPage'

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="pb-[60px] md:pb-0">
        {children}
      </div>
    </>
  )
}

function AppRoutes() {
  useVisitorTracker()
  return (
    <Routes>
      {/* Public store routes */}
      <Route path="/"           element={<PublicLayout><HomePage /></PublicLayout>} />
      <Route path="/shop"       element={<PublicLayout><ShopPage /></PublicLayout>} />
      <Route path="/branches"   element={<PublicLayout><BranchesPage /></PublicLayout>} />
      <Route path="/calculator" element={<PublicLayout><CalculatorPage /></PublicLayout>} />
      <Route path="/prices"     element={<PublicLayout><PricesPage /></PublicLayout>} />
      <Route path="/contact"    element={<PublicLayout><ContactPage /></PublicLayout>} />

      {/* Admin routes — no Navbar */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute><AdminDashboard /></ProtectedRoute>
      } />
      <Route path="/admin/images" element={
        <ProtectedRoute><ImageUploadPage /></ProtectedRoute>
      } />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
