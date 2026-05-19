import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Login page
function Login() {

  // Input states
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // Error state
  const [error, setError] = useState('')

  // Navigation
  const navigate = useNavigate()

  // Fake login handler
  const handleLogin = (
    event: React.FormEvent
  ) => {

    // Prevent page reload
    event.preventDefault()

    // ================= ADMIN =================
    if (
      username === 'admin' &&
      password === 'admin123'
    ) {
      localStorage.setItem('role', 'admin')
      navigate('/admin/dashboard')
      return
    }

    // ============== INVENTORY STAFF ==============
    if (
      username === 'staff' &&
      password === 'staff123'
    ) {

      navigate('/staff/dashboard')
      return
    }

    // ============== TECHNICIAN ==============
    if (
      username === 'tech' &&
      password === 'tech123'
    ) {
      localStorage.setItem('role', 'technician')
      navigate('/technician/dashboard')
      return
    }

    // Invalid credentials
    setError('Invalid username or password')
  }

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center">

      {/* Login Card */}
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-gray-800">
            POS SYSTEM
          </h1>

          <p className="text-gray-500 mt-2">
            Inventory & Sales Management
          </p>

        </div>

        {/* Login Form */}
        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-5"
        >

          {/* Username */}
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-600 text-sm">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition text-white p-3 rounded-lg font-semibold"
          >
            Login
          </button>

        </form>

        {/* Demo Credentials */}
        <div className="mt-8 text-sm text-gray-500 border-t pt-4">

          <p className="font-semibold mb-2">
            Demo Accounts
          </p>

          <p>
            Admin: admin / admin123
          </p>

          <p>
            Staff: staff / staff123
          </p>

          <p>
            Technician: tech / tech123
          </p>

        </div>

      </div>

    </div>
  )
}

export default Login