import "./SignUp.css"
import Input from "./input/input.jsx"
import nameImage from "../../assets/fullNameIcon.png"
import phoneImage from "../../assets/phone (1).png"
import emailImage from "../../assets/emailImage.png"
import passwordImage from "../../assets/password.png"
import { useState } from "react"

export default function SignUpPage({onLogin}){

    const [rememberName, setRememberName] = useState('')
    const [rememberPhone, setRememberPhone] = useState('')
    const [rememberEmail, setRememberEmail] = useState('')
    const [rememberPassword, setRememberPassword] = useState('')
    const [rememberConfirmPassword, setRememberConfirmPassword] = useState('')
    const [message, setMessage] = useState('')

    async function handleSignUp(e){
        e.preventDefault()

        if(rememberPassword !== rememberConfirmPassword){
            setMessage('Parolele nu coincid.')
            return
        }

        try {
            const response = await fetch('http://localhost:6969/user-post', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: rememberName,
                    phone: rememberPhone,
                    email: rememberEmail,
                    password: rememberPassword,
                }),
            })
            const result = await response.json()

            if (!response.ok) {
                setMessage(result.message || 'Nu s-a putut crea contul.')
                return
            }

            setMessage('Cont creat. Te poti loga acum.')
        } catch (error) {
            setMessage('Nu s-a putut conecta la server.')
        }
    }

    return(
    <div className="auth-card signup-container">
        <div className="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        
        
        </div>

        <form className="inputs-wrapper" onSubmit={handleSignUp}>
            <Input text={'Full name'} image={nameImage} type="text" setThing={setRememberName}/>
            <Input text={'Telephone'} image={phoneImage} type="tel" setThing={setRememberPhone}/>
            <Input text={'E-mail'} image={emailImage} type="email" setThing={setRememberEmail}/>
            <Input text={'Password'} image={passwordImage} type="password" setThing={setRememberPassword}/>
            <Input text={'Confirm Password'} image={passwordImage} type="password" setThing={setRememberConfirmPassword}/>

            <div className="button-wrapper">
                <button className="auth-submit" type="submit">Sign up</button>
            </div>
            {message && <p className="auth-message">{message}</p>}
        
        
        </form>

        <p className="auth-switch">Already have an account? Press here to <button type="button" onClick={onLogin}>sign in</button></p>
    </div>
    )
}
