import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Registration from './pages/Registration'
import SignIn from './pages/SignIn'
import Home from './pages/Home'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('currentUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('currentUser')
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/signin" replace />} />
        <Route 
          path="/register" 
          element={<Registration />} 
        />
        <Route 
          path="/signin" 
          element={
            isAuthenticated ? (
              <Navigate to="/home" replace />
            ) : (
              <SignIn onLogin={handleLogin} />
            )
          } 
        />
        <Route 
          path="/home" 
          element={
            isAuthenticated ? (
              <Home user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/signin" replace />
            )
          } 
        />
      </Routes>
    </Router>
  )
}

export default App
