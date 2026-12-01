import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import AuthProvider from './context/AuthProvider'
import ProgressProvider from './context/ProgressProvider'
import Layout from './components/layout/Layout'
import ScrollManager from './components/layout/ScrollManager'
import ProtectedRoute from './components/layout/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import World from './pages/World'
import Lesson from './pages/Lesson'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <ProgressProvider>
          <ScrollManager />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route
                path="dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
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
