import { useState } from 'react'
import './CreatePost.css'
import turtleImage from '../assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from '../assets/Group.png'
import backgroundImage from '../assets/Layer_1.png'
import linkImage from '../assets/link.png'

export default function CreatePostPage({ onClose }) {
  const [videoFile, setVideoFile] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <main className="create-post-stage">
      <img className="create-post-graphic post-turtle" src={turtleImage} alt="" />
      <img className="create-post-graphic post-phone" src={phoneImage} alt="" />
      <img className="create-post-graphic post-doodle" src={backgroundImage} alt="" />

      <section className="create-post-panel">
        <button className="close-post" type="button" onClick={onClose} aria-label="Close">×</button>

        <label className="upload-area">
          <span className="upload-button">
            <img src={linkImage} alt="" />
            Upload video
          </span>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files[0]?.name || '')}
          />
          {videoFile && <span className="selected-video">{videoFile}</span>}
        </label>

        <form className="post-form" onSubmit={handleSubmit}>
          <input aria-label="Video name" placeholder="Video name:" required />
          <textarea aria-label="Description" placeholder="Description:" rows="2" />
          <input aria-label="Tags" placeholder="Tags:" />
          <button className="post-vlog-button" type="submit">Post vlog</button>
        </form>
      </section>
    </main>
  )
}
