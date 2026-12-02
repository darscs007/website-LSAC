import './SignUp.css'
import Input from './input/input.jsx'
import emailImage from '../../assets/emailImage.png'
import { useState } from 'react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSend(e) {
    e.preventDefault()
    setMessage('Vei primi un link de resetare daca exista emailul')
  }

  return (
    <div className="auth-card forgot-container">
      <div className="title-wrapper">
        <p>Forgot password</p>
      </div>

      <form className="inputs-wrapper" onSubmit={handleSend}>
        <Input text="E-mail" image={emailImage} type="email" setThing={setEmail} />
        <div className="button-wrapper">
          <button className="auth-submit" type="submit">Send</button>
        </div>
        {message && <p className="auth-message">{message}</p>}
      </form>
    </div>
  )
}
