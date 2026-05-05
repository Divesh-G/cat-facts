import { useState } from 'react'

const Login = ({ users, onLogin, onGoRegister }) => {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  const ADMIN = { username: 'Dibash', password: '123456' }

  const handleSubmit = (e) => {
    e.preventDefault()
    const isAdmin = form.username === ADMIN.username && form.password === ADMIN.password
    const match = users.find(u => u.username === form.username && u.password === form.password)
    if (isAdmin || match) {
      onLogin(form.username)
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Login</h1>
        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium">
            Login
          </button>
        </form>
        <p className="text-sm text-center mt-4 text-gray-600">
          Don't have an account?{' '}
          <span onClick={onGoRegister} className="text-blue-600 cursor-pointer hover:underline">Register</span>
        </p>
      </div>
    </div>
  )
}

export default Login
