import { useEffect, useRef, useState } from 'react'
import './Profile.css'
import turtleImage from '../assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from '../assets/Group.png'
import backgroundImage from '../assets/Layer_1.png'
import cameraImage from '../assets/icons8-camera-50 1.png'
import filterImage from '../assets/icons8-filter-24 1.png'
import playImage from '../assets/icons8-play-50 1.png'
import triangleImage from '../assets/Polygon 2.png'

function VideoCard({ video, onOpen }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <article className="video-item">
      {video.videoUrl ? (
        <div className="video-player-wrap">
          <video
            ref={videoRef}
            className="video-card video-thumbnail video-player"
            controls
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            aria-label={`Play vlog ${video._id}`}
          >
            <source src={`http://localhost:6969${video.videoUrl}`} />
          </video>
          {!isPlaying && (
            <button
              className="video-play-overlay"
              type="button"
              aria-label="Play video"
              onClick={() => videoRef.current?.play()}
            >
              <img src={playImage} alt="" />
            </button>
          )}
        </div>
      ) : (
        <button className="video-card" type="button" aria-label={`Play vlog ${video._id}`}>
          <span className="video-thumbnail">
            <img src={playImage} alt="" />
          </span>
        </button>
      )}
      <div className="video-meta">
        <span className="video-title">{video.name}</span>
        <button className="video-menu" type="button" aria-label="Edit video" onClick={() => onOpen(video)}>⋮</button>
      </div>
      <div className="video-views">
        <img src={triangleImage} alt="" />
        <span>{video.views || 0}</span>
      </div>
    </article>
  )
}

function VideoPopup({ video, onClose, onChange, onSave, onDelete }) {
  const titleIsEmpty = video.name.trim().length === 0

  return (
    <div className="video-popup-overlay" onClick={onClose}>
      <section className="video-popup" role="dialog" aria-modal="true" aria-label="Edit video" onClick={(e) => e.stopPropagation()}>
        <button className="video-popup-close" type="button" onClick={onClose} aria-label="Close">×</button>
        <div className="video-popup-thumbnail">
          <img src={playImage} alt="" />
        </div>
        <div className="video-popup-content">
          <label className={`video-popup-field${titleIsEmpty ? ' invalid' : ''}`}>
            <span>Video name:</span>
            <input value={video.name} onChange={(e) => onChange('name', e.target.value)} />
          </label>
          {titleIsEmpty && <span className="video-title-error">Title is required</span>}
          <label className="video-popup-field">
            <span>Description:</span>
            <input value={video.description || ''} onChange={(e) => onChange('description', e.target.value)} />
          </label>
          <label className="video-popup-field">
            <span>Tags:</span>
            <input
              value={Array.isArray(video.tags) ? video.tags.join(', ') : video.tags || ''}
              onChange={(e) => onChange('tags', e.target.value)}
            />
          </label>
          <div className="video-popup-actions">
            <button className="save-video-button" type="button" disabled={titleIsEmpty} onClick={onSave}>Save changes</button>
            <button className="delete-video-button" type="button" onClick={onDelete}>Delete video</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function ProfilePage({ user, onCreatePost }) {
  const [videos, setVideos] = useState([])
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch(`http://localhost:6969/user-vlogs/${user.id}`)
      .then((response) => response.json())
      .then((result) => setVideos(result.vlogs || []))
      .catch(() => setMessage('Could not load vlogs.'))
  }, [user.id])

  function changeSelectedVideo(field, value) {
    setSelectedVideo((currentVideo) => ({ ...currentVideo, [field]: value }))
  }

  async function saveSelectedVideo() {
    if (!selectedVideo || selectedVideo.name.trim().length === 0) {
      return
    }

    try {
      const response = await fetch(`http://localhost:6969/vlog-edit/${selectedVideo._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          name: selectedVideo.name,
          description: selectedVideo.description || '',
          tags: Array.isArray(selectedVideo.tags)
            ? selectedVideo.tags
            : selectedVideo.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        }),
      })
      const result = await response.json()

      if (!response.ok) {
        setMessage(result.message || 'Could not save changes.')
        return
      }

      setVideos((currentVideos) => currentVideos.map((video) => (
        video._id === result.vlog._id ? result.vlog : video
      )))
      setSelectedVideo(null)
      setMessage('')
    } catch (error) {
      setMessage('Could not connect to the server.')
    }
  }

  async function deleteSelectedVideo() {
    if (!selectedVideo) {
      return
    }

    try {
      const response = await fetch(`http://localhost:6969/vlog-delete/${selectedVideo._id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      })
      const result = await response.json()

      if (!response.ok) {
        setMessage(result.message || 'Could not delete the vlog.')
        return
      }

      setVideos((currentVideos) => currentVideos.filter((video) => video._id !== selectedVideo._id))
      setSelectedVideo(null)
      setMessage('')
    } catch (error) {
      setMessage('Could not connect to the server.')
    }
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
            <h1>{user.name}</h1>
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

          {message && <p className="auth-message">{message}</p>}
          <div className="video-grid">
            {videos.map((video) => <VideoCard key={video._id} video={video} onOpen={setSelectedVideo} />)}
          </div>
        </section>
      </section>

      {selectedVideo && (
        <VideoPopup
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onChange={changeSelectedVideo}
          onSave={saveSelectedVideo}
          onDelete={deleteSelectedVideo}
        />
      )}
    </main>
  )
}
