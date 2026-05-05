import { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'

function App() {
  const [page, setPage] = useState('login')
  const [users, setUsers] = useState([])
  const [loggedInUser, setLoggedInUser] = useState(null)

  const handleRegister = (newUser) => {
    setUsers([...users, newUser])
    setPage('login')
  }

  const handleLogin = (username) => {
    setLoggedInUser(username)
    setPage('dashboard')
  }

  const handleLogout = () => {
    setLoggedInUser(null)
    setPage('login')
  }

  return (
    <div>
      {page === 'login' && (
        <Login users={users} onLogin={handleLogin} onGoRegister={() => setPage('register')} />
      )}
      {page === 'register' && (
        <Register onRegister={handleRegister} onGoLogin={() => setPage('login')} />
      )}
      {(page === 'dashboard' || page === 'home') && (
        <Dashboard user={loggedInUser} onLogout={handleLogout} page={page} setPage={setPage} />
      )}
    </div>
  )
}

export default App
