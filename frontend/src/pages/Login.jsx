import './SignUp.css'
import Input from './input/input.jsx'
import emailImage from '../../assets/emailImage.png'
import passwordImage from '../../assets/password.png'
import { useState } from 'react'

export default function LoginPage({ onSignup, onForgot, onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(e) {
    e.preventDefault()
    onLogin()
  }

  return (
    <div className="auth-card login-container">
      <div className="title-wrapper">
        <p>Bine ai revenit, influencer IT!</p>
      </div>

      <form className="inputs-wrapper" onSubmit={handleLogin}>
        <Input text="E-mail" image={emailImage} type="email" setThing={setEmail} />
        <Input text="Password" image={passwordImage} type="password" setThing={setPassword} />

        <button
          className="forgot-password"
          type="button"
          onClick={() => {
            if (onForgot) {
              onForgot()
            }
          }}
        >
          Forgot password
        </button>

        <div className="button-wrapper">
          <button className="auth-submit" type="submit">Log in</button>
        </div>
      </form>

      <p className="auth-switch">No account? Press here to <button type="button" onClick={onSignup}>sign up</button></p>
    </div>
  )
}
