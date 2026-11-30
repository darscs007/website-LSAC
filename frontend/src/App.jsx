import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/SignUp.jsx'
import LoginPage from './pages/Login.jsx'
import navbarImage from './assets/Group 164.png'
import turtleImage from './assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from './assets/Group.png'
import backgroundImage from './assets/Layer_1.png'

function App() {
  const [page, setPage] = useState('signup')

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="logo">
          <span>Vlog</span>
          <strong>IT</strong>
        </div>

        <img className="navbar-image" src={navbarImage} alt="" />

        <nav className="navbar-actions">
          <button type="button" className="search-link" aria-label="Search">Search</button>
          <button
            type="button"
            aria-label="Login"
            className={page === 'login' ? 'nav-button active' : 'nav-button'}
            onClick={() => setPage('login')}
          >
            Login
          </button>
          <button
            type="button"
            aria-label="Register"
            className={page === 'signup' ? 'nav-button active' : 'nav-button'}
            onClick={() => setPage('signup')}
          >
            Register
          </button>
        </nav>
      </header>

      <main className="auth-stage">
        <img className="auth-graphic turtle-graphic" src={turtleImage} alt="Mascota Vlog IT" />
        <img className="auth-graphic phone-graphic" src={phoneImage} alt="Telefon" />
        <img className="auth-graphic background-graphic" src={backgroundImage} alt="" />

        {page === 'login' ? (
          <LoginPage onSignup={() => setPage('signup')} />
        ) : (
          <SignUpPage onLogin={() => setPage('login')} />
        )}
      </main>
    </div>
  )
}

export default App
