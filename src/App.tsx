import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { LoginPage } from './pages/LoginPage'
import { CharacterListPage } from './pages/CharacterListPage'
import { CharacterFormPage } from './pages/CharacterFormPage'
import { CharacterViewPage } from './pages/CharacterViewPage'
import { LoadingSpinner } from './components/ui/LoadingSpinner'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-cthulhu-dark flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-cthulhu-dark flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (session) {
    return <Navigate to="/characters" replace />
  }

  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={
        <PublicRoute>
          <LoginPage />
        </PublicRoute>
      } />
      <Route path="/characters" element={
        <ProtectedRoute>
          <CharacterListPage />
        </ProtectedRoute>
      } />
      <Route path="/characters/new" element={
        <ProtectedRoute>
          <CharacterFormPage />
        </ProtectedRoute>
      } />
      <Route path="/characters/:id" element={
        <ProtectedRoute>
          <CharacterViewPage />
        </ProtectedRoute>
      } />
      <Route path="/characters/:id/edit" element={
        <ProtectedRoute>
          <CharacterFormPage />
        </ProtectedRoute>
      } />
      <Route path="/" element={<Navigate to="/characters" replace />} />
      <Route path="*" element={<Navigate to="/characters" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
