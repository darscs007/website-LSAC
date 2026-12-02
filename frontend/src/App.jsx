import { useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage.jsx'
import SignUpPage from './pages/SignUp.jsx'
import LoginPage from './pages/Login.jsx'
import ForgotPasswordPage from './pages/ForgotPassword.jsx'
import logoImage from './assets/logo.svg'
import navbarImage from './assets/Group 164.png'
import menuImage from './assets/Group 124.png'
import turtleImage from './assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from './assets/Group.png'
import backgroundImage from './assets/Layer_1.png'

function App() {
  const [page, setPage] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  function goToPage(nextPage) {
    setPage(nextPage)
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <img className="topbar-image" src={navbarImage} alt="" />

        <button className="brand" type="button" onClick={() => goToPage('home')} aria-label="Vlog IT homepage">
          <span>Vlog</span>
          <img src={logoImage} alt="IT" />
        </button>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Deschide meniul"
          aria-expanded={menuOpen}
        >
          <img src={menuImage} alt="" />
        </button>

        <nav className={menuOpen ? 'top-nav menu-open' : 'top-nav'}>
          <button className="search-button" type="button" onClick={() => goToPage('home')} aria-label="Search">Search</button>
          <button
            type="button"
            className={`nav-login ${page === 'login' || page === 'forgot' ? 'active' : ''}`}
            onClick={() => goToPage('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`nav-register ${page === 'signup' ? 'active' : ''}`}
            onClick={() => goToPage('signup')}
          >
            Register
          </button>
        </nav>
      </header>

      {page === 'home' ? (
        <HomePage />
      ) : (
        <main className="auth-stage">
          <img className="auth-graphic turtle-graphic" src={turtleImage} alt="Mascota Vlog IT" />
          <img className="auth-graphic phone-graphic" src={phoneImage} alt="Telefon" />
          <img className="auth-graphic background-graphic" src={backgroundImage} alt="" />

          {page === 'forgot' ? (
            <ForgotPasswordPage />
          ) : page === 'login' ? (
            <LoginPage onSignup={() => goToPage('signup')} onForgot={() => goToPage('forgot')} />
          ) : (
            <SignUpPage onLogin={() => goToPage('login')} />
          )}
        </main>
      )}
    </div>
  )
}

export default App
