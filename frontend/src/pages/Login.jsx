import { useState } from 'react'
import { loginUser } from '../services/auth'
import './Login.css'

function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleLogin = async (event) => {

    event.preventDefault()

    setError('')
    setSuccess('')
    setLoading(true)

    try {

      const response = await loginUser({
        email,
        password
      })

      sessionStorage.setItem('token', response.token)
      sessionStorage.setItem(
        'user',
        JSON.stringify(response.user)
      )

      setSuccess(
        `Welcome, ${response.user.fullName}! Login successful.`
      )

    } catch (error) {

      const message =
        error.response?.data?.message ||
        'Login failed. Please check your details.'

      setError(message)

    } finally {

      setLoading(false)

    }
  }

  return (
    <main className="login-page">

      <div className="login-card">

        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Sign in to your Foodie account
        </p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          {success && (
            <p className="login-success">{success}</p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>

        </form>

      </div>

    </main>
  )
}

export default Login
