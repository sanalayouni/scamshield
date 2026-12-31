import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { keycloak } from './keycloak'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Home from './pages/Home'
import Result from './pages/Result'
import ReportForm from './pages/ReportForm'
import MyReports from './pages/MyReports'
import Alerts from './pages/Alerts'

export default function App() {
  const logged = keycloak.authenticated

  return (
    <BrowserRouter>
      <Routes>
        {/* Login & Sign Up — public, no app shell */}
        <Route
          path="/login"
          element={logged ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={logged ? <Navigate to="/" replace /> : <SignUp />}
        />

        {/* Shared app shell (header + footer) */}
        <Route element={<Layout />}>
          {/* Public lookup routes (matching backend permitAll) */}
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />

          {/* Authenticated routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/report" element={<ReportForm />} />
            <Route path="/my-reports" element={<MyReports />} />
            <Route path="/alerts" element={<Alerts />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
