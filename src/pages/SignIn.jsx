import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './SignIn.css'

function SignIn({ onLogin }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate API call delay
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(
        u => u.username === formData.username && u.password === formData.password
      )

      if (user) {
        // Remove password from user object before storing
        const { password, ...userWithoutPassword } = user
        onLogin(userWithoutPassword)
        navigate('/home')
      } else {
        setError('Invalid username or password')
      }
      setIsLoading(false)
    }, 500)
  }

  return (
    <div className="signin-container">
      <div className="signin-card">
        <div className="logo-section">
          <h1 className="app-logo">SecureVault</h1>
          <p className="app-tagline">Welcome Back</p>
        </div>
        
        <h2>Sign In to Your Account</h2>
        
        <form onSubmit={handleSubmit} className="signin-form">
          {error && <div className="error-alert">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="register-link">
          Don't have an account? <Link to="/register">Register Now</Link>
        </p>
      </div>
    </div>
  )
}

export default SignIn
