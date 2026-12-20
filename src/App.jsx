import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import AuthProvider from './context/AuthProvider'
import ProgressProvider from './context/ProgressProvider'
import Layout from './components/layout/Layout'
import ScrollManager from './components/layout/ScrollManager'
import Seo from './components/layout/Seo'
import ProtectedRoute from './components/layout/ProtectedRoute'
import Home from './pages/Home'
import { useAuth } from './context/useAuth'
import CodeQuest from './components/home/CodeQuest'
import WorldMap from './components/home/WorldMap'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Arena from './pages/Arena'
import Patterns from './pages/Patterns'
import Atlas from './pages/Atlas'
import Trophies from './pages/Trophies'
import World from './pages/World'
import Lesson from './pages/Lesson'
import NotFound from './pages/NotFound'

function LandingRoute() {
  const { user, loading, recovery } = useAuth()
  const {hash} = useLocation()
  if (loading) return <div role="status" className="grid min-h-screen place-items-center text-[#35645b]">Loading Pipo…</div>
  if (recovery) return <Navigate to="/reset-password" replace />
  return user ? <Navigate to={hash === "#play" ? "/play" : hash === "#worlds" ? "/worlds" : "/dashboard"} replace /> : <Home />
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <ProgressProvider>
          <ScrollManager />
          <Seo />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<LandingRoute />} />
              <Route path="demo" element={<div className="public-demo pt-16"><CodeQuest /></div>} />
              <Route path="explore" element={<div className="public-explore pt-24"><WorldMap /></div>} />
              <Route path="play" element={<ProtectedRoute><div className="pt-16"><CodeQuest /></div></ProtectedRoute>} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route path="reset-password" element={<ResetPassword />} />
              <Route
                path="dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="worlds" element={<ProtectedRoute><Atlas /></ProtectedRoute>} />
              <Route path="trophies" element={<ProtectedRoute><Trophies /></ProtectedRoute>} />
              <Route path="arena" element={<Arena />} />
              <Route path="patterns" element={<Patterns />} />
              <Route path="learn/:worldId" element={<ProtectedRoute><World /></ProtectedRoute>} />
              <Route path="learn/:worldId/:lessonId" element={<ProtectedRoute><Lesson /></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          </ProgressProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
