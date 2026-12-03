import './HomePage.css'
import logoImage from '../assets/logo.svg'
import turtleImage from '../assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from '../assets/Group.png'
import backgroundImage from '../assets/Layer_1.png'
import iconsImage from '../assets/icons.png'
import frameLines from '../assets/GroupLines.png'

function SocialLinks() {
  return (
    <footer className="social-footer" aria-label="Retele sociale">
      <img src={iconsImage} alt="Instagram, Facebook, YouTube si Twitch" />
    </footer>
  )
}

export default function HomePage({ isLoggedIn = false }) {
  return (
    <main className="home-page">
      <section className="home-hero">
        <img className="hero-frame" src={frameLines} alt="" />
        <img className="hero-turtle" src={turtleImage} alt="Mascota Vlog IT" />
        <img className="hero-logo" src={logoImage} alt="IT" />
        <h1 className="hero-wordmark">VLOGS</h1>
        <img className="hero-phone" src={phoneImage} alt="Telefon pe trepied pentru filmare" />
        <img className="hero-doodle" src={backgroundImage} alt="" />
      </section>

      <div className="home-tagline">
        {isLoggedIn ? 'Ai intrat in cont! Hatz cu vlog' : 'Bine ai venit la platforma de vloguri a departamentului de IT!'}
      </div>

      <section className="home-gallery">
        <img className="gallery-phone" src={phoneImage} alt="Telefon pe trepied" />
        <img className="gallery-turtle" src={turtleImage} alt="Mascota Vlog IT" />
        <img className="gallery-doodle" src={backgroundImage} alt="" />
      </section>

      <SocialLinks />
    </main>
  )
}
