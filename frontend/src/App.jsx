import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/useAuth'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import NoteEditor from './pages/NoteEditor'
import Spinner from './components/ui/Spinner'

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="min-h-screen app-bg grid place-items-center">
        <div className="glass-card px-6 py-5 flex items-center gap-3">
          <Spinner />
          <div className="text-sm text-white/70">Loading workspace…</div>
        </div>
      </div>
    )
  }
  return user ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/notes/new" element={<PrivateRoute><NoteEditor /></PrivateRoute>} />
      <Route path="/notes/:id" element={<PrivateRoute><NoteEditor /></PrivateRoute>} />
    </Routes>
  )
}
