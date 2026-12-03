import { useState } from 'react'
import { createPortal } from 'react-dom'
import './Profile.css'
import turtleImage from '../assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from '../assets/Group.png'
import backgroundImage from '../assets/Layer_1.png'
import cameraImage from '../assets/icons8-camera-50 1.png'
import filterImage from '../assets/icons8-filter-24 1.png'
import playImage from '../assets/icons8-play-50 1.png'
import triangleImage from '../assets/Polygon 2.png'

const startingVideos = [1, 2, 3].map((id) => ({
  id,
  title: 'TITLUTITLUTITLU',
  description: 'adwadasdawdt',
  tags: 'NONE',
}))

function VideoCard({ video, onOpen }) {
  return (
    <article className="video-item">
      <button className="video-card" type="button" aria-label={`Play vlog ${video.id}`}>
        <span className="video-thumbnail">
          <img src={playImage} alt="" />
        </span>
      </button>
      <div className="video-meta">
        <span className="video-title">{video.title}</span>
        <button className="video-menu" type="button" aria-label="More video options" onClick={() => onOpen(video)}>⋮</button>
      </div>
      <div className="video-views">
        <img src={triangleImage} alt="" />
        <span>1.5K</span>
      </div>
    </article>
  )
}

function VideoPopup({ video, onClose, onDelete, onChange, onSave }) {
  const titleIsEmpty = video.title.trim().length === 0

  return (
    <div className="video-popup-overlay" onClick={onClose}>
      <section className="video-popup" role="dialog" aria-modal="true" aria-label="Video details" onClick={(e) => e.stopPropagation()}>
        <button className="video-popup-close" type="button" onClick={onClose} aria-label="Close">×</button>
        <div className="video-popup-thumbnail">
          <img src={playImage} alt="" />
        </div>
        <div className="video-popup-content">
          <label className={`video-popup-field${titleIsEmpty ? ' invalid' : ''}`}>
            <span>Video name:</span>
            <input
              value={video.title}
              aria-invalid={titleIsEmpty}
              onChange={(e) => onChange('title', e.target.value)}
            />
          </label>
          {titleIsEmpty && <span className="video-title-error">Title is required</span>}
          <label className="video-popup-field">
            <span>Description:</span>
            <input value={video.description} onChange={(e) => onChange('description', e.target.value)} />
          </label>
          <label className="video-popup-field">
            <span>Tags:</span>
            <input value={video.tags} onChange={(e) => onChange('tags', e.target.value)} />
          </label>
          <div className="video-popup-actions">
            <button
              className="save-video-button"
              type="button"
              disabled={titleIsEmpty}
              onClick={onSave}
            >
              Save changes
            </button>
            <button className="delete-video-button" type="button" onClick={() => onDelete(video.id)}>Delete video</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function ProfilePage({ onCreatePost }) {
  const [videos, setVideos] = useState(startingVideos)
  const [selectedVideo, setSelectedVideo] = useState(null)

  function deleteVideo(id) {
    setVideos(videos.filter((video) => video.id !== id))
    setSelectedVideo(null)
  }

  function changeSelectedVideo(field, value) {
    setSelectedVideo((currentVideo) => ({ ...currentVideo, [field]: value }))
  }

  function saveSelectedVideo() {
    if (!selectedVideo || selectedVideo.title.trim().length === 0) {
      return
    }

    setVideos((currentVideos) => currentVideos.map((video) => (
      video.id === selectedVideo.id ? selectedVideo : video
    )))
    setSelectedVideo(null)
  }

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
            <button className="profile-action create-post" type="button" onClick={onCreatePost}>Create Post</button>
            <h2>My Vlogs</h2>
            <button className="profile-action filter-button" type="button">
              <img src={filterImage} alt="" />
              Filters
            </button>
          </div>

          <div className="video-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} onOpen={setSelectedVideo} />
            ))}
          </div>
        </section>
      </section>

      {selectedVideo && (
        createPortal(
          <VideoPopup
            video={selectedVideo}
            onClose={() => setSelectedVideo(null)}
            onDelete={deleteVideo}
            onChange={changeSelectedVideo}
            onSave={saveSelectedVideo}
          />,
          document.body,
        )
      )}
    </main>
  )
}
