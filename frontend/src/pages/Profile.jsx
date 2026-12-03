import './Profile.css'
import turtleImage from '../assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from '../assets/Group.png'
import backgroundImage from '../assets/Layer_1.png'
import cameraImage from '../assets/icons8-camera-50 1.png'
import filterImage from '../assets/icons8-filter-24 1.png'
import playImage from '../assets/icons8-play-50 1.png'
import triangleImage from '../assets/Polygon 2.png'

const videos = [1, 2, 3]

function VideoCard({ number }) {
  return (
    <article className="video-item">
      <button className="video-card" type="button" aria-label={`Play vlog ${number}`}>
        <span className="video-thumbnail">
          <img src={playImage} alt="" />
        </span>
      </button>
      <div className="video-meta">
        <span className="video-title">Titlu</span>
        <button className="video-menu" type="button" aria-label="More video options">⋮</button>
      </div>
      <div className="video-views">
        <img src={triangleImage} alt="" />
        <span>1.5K</span>
      </div>
    </article>
  )
}

export default function ProfilePage() {
  return (
    <main className="profile-stage">
      <img className="profile-graphic profile-turtle" src={turtleImage} alt="" />
      <img className="profile-graphic profile-phone" src={phoneImage} alt="" />
      <img className="profile-graphic profile-doodle" src={backgroundImage} alt="" />

      <section className="profile-panel">
        <header className="profile-header">
          <button className="avatar-button" type="button" aria-label="Change profile picture">
            <img src={cameraImage} alt="" />
          </button>
          <div className="profile-user-info">
            <h1>dars</h1>
            <div className="profile-details">
              <p>Subscribers: 0</p>
              <button className="profile-action" type="button">Edit Profile</button>
            </div>
          </div>
        </header>

        <section className="vlogs-section">
          <div className="vlogs-toolbar">
            <button className="profile-action create-post" type="button">Create Post</button>
            <h2>My Vlogs</h2>
            <button className="profile-action filter-button" type="button">
              <img src={filterImage} alt="" />
              Filters
            </button>
          </div>

          <div className="video-grid">
            {videos.map((number) => <VideoCard key={number} number={number} />)}
          </div>
        </section>
      </section>
    </main>
  )
}
