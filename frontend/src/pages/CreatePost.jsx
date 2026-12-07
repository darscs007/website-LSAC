import { useState } from 'react'
import './CreatePost.css'
import turtleImage from '../assets/425375798_28e91929-2b17-404f-895c-8dd31ff6b355 1.png'
import phoneImage from '../assets/Group.png'
import backgroundImage from '../assets/Layer_1.png'
import linkImage from '../assets/link.png'

export default function CreatePostPage({ onClose, userId }) {
  const [videoFile, setVideoFile] = useState(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const postData = new FormData()
      postData.append('video', videoFile)
      postData.append('userId', userId)
      postData.append('name', name)
      postData.append('description', description)
      postData.append('tags', tags)

      const response = await fetch('http://localhost:6969/vlog-post', {
        method: 'POST',
        body: postData,
      })
      const result = await response.json()

      if (!response.ok) {
        setMessage(result.message || 'Could not post the vlog.')
        return
      }

      onClose()
    } catch (error) {
      setMessage('Could not connect to the server.')
    }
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
            onChange={(e) => setVideoFile(e.target.files[0] || null)}
            required
          />
          {videoFile && <span className="selected-video">{videoFile.name}</span>}
        </label>

        <form className="post-form" onSubmit={handleSubmit}>
          <input aria-label="Video name" placeholder="Video name:" value={name} onChange={(e) => setName(e.target.value)} required />
          <textarea aria-label="Description" placeholder="Description:" rows="2" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input aria-label="Tags" placeholder="Tags:" value={tags} onChange={(e) => setTags(e.target.value)} />
          <button className="post-vlog-button" type="submit">Post vlog</button>
          {message && <p className="auth-message">{message}</p>}
        </form>
      </section>
    </main>
  )
}
