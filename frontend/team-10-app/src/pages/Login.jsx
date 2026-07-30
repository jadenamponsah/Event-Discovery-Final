import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const canLogin = username.trim() !== '' && password.trim() !== ''

  function handleSubmit(event) {
    event.preventDefault()
    if (!canLogin) return
    navigate('/')
  }

  return (
    <section className="login">
      <div className="login-panel">
        <p className="login-brand">What's The Word.</p>
        <h1>Login</h1>
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label className="login-field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          <button type="submit" className="login-button" disabled={!canLogin}>
            Login
          </button>
        </form>
      </div>
    </section>
  )
}

export default Login
