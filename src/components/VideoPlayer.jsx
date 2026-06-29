import React, { useState } from 'react'

export default function VideoPlayer({ videoUrl, title }) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="video-player">
      <div className="video-container">
        {isPlaying ? (
          <video controls>
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="video-placeholder" onClick={() => setIsPlaying(true)}>
            <button className="play-button">▶ Play Video</button>
          </div>
        )}
      </div>
      <h3>{title}</h3>
    </div>
  )
}
