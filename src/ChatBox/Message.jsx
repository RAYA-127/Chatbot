import React from 'react'
import clgpic from './All_Images/clgpic.jpeg'
import rayadance from './All_Images/rayadance.mp4'
import anime from './All_Images/anime.mp4'
import betta from './All_Images/betta.mp4'
import chintu1 from './All_Images/chintu1.jpeg'
import chintu2 from './All_Images/chintu2.jpeg'
import rayafav from './All_Images/rayafav.mp4'
import lovely from './All_Images/lovely.jpeg'
import robot from './robot.png'
import user from './user.png'
import { days } from './days'

const mediaMap = {
  clgpic: { src: clgpic, alt: "Raya's Favorite Pic", type: 'image' },
  rayadance: { src: rayadance, alt: 'Raya Dance Video', type: 'video' },
  anime: { src: anime, alt: 'Anime Video', type: 'video' },
  betta: { src: betta, alt: 'Betta Video', type: 'video' },
  chintu1: { src: chintu1, alt: 'Chintu 1', type: 'image' },
  chintu2: { src: chintu2, alt: 'Chintu 2', type: 'image' },
  rayafav: { src: rayafav, alt: 'Raya Birthday Video', type: 'video' },
  lovely: { src: lovely, alt: 'Lovely Pic', type: 'image' },
  'clgpic.jpeg': { src: clgpic, alt: "Raya's Favorite Pic", type: 'image' },
  'rayadance.mp4': { src: rayadance, alt: 'Raya Dance Video', type: 'video' },
  'anime.mp4': { src: anime, alt: 'Anime Video', type: 'video' },
  'betta.mp4': { src: betta, alt: 'Betta Video', type: 'video' },
  'chintu1.jpeg': { src: chintu1, alt: 'Chintu 1', type: 'image' },
  'chintu2.jpeg': { src: chintu2, alt: 'Chintu 2', type: 'image' },
  'rayafav.mp4': { src: rayafav, alt: 'Raya Birthday Video', type: 'video' },
  'lovely.jpeg': { src: lovely, alt: 'Lovely Pic', type: 'image' }
}

const renderMessageContent = (msg) => {
  const key = msg?.key || msg?.content || msg

  if (msg?.type === 'image' || msg?.type === 'video') {
    const media = mediaMap[key]

    if (media?.type === 'image') {
      return <img src={media.src} alt={media.alt} className="message-image" />
    }

    if (media?.type === 'video') {
      return <video src={media.src} controls className="message-video" />
    }
  }

  if (typeof msg === 'string' && mediaMap[msg]) {
    const media = mediaMap[msg]

    if (media.type === 'image') {
      return <img src={media.src} alt={media.alt} className="message-image" />
    }

    if (media.type === 'video') {
      return <video src={media.src} controls className="message-video" />
    }
  }

  return <span>{msg?.content || msg || ''}</span>
}

const Message = ({ message: msg, sender: msg2, time }) => {
  const isUser = msg2 === 'user';

  return (
    <div className={`message-row ${isUser ? 'user-row' : 'robot-row'}`}>
      {!isUser && (
        <div className="avatar-wrapper robot-avatar">
          <img src={robot} alt="AI Avatar" />
        </div>
      )}

      <div className={`message-bubble ${isUser ? 'user-bubble' : 'robot-bubble'}`}>
        <div className="message-text"><p style={{ whiteSpace: 'pre-line' }}>
          {renderMessageContent(msg)}
        </p>
        </div>
        {time && <span className="message-time">{days(time).valueOf('HH:mm')}</span>}
      </div>

      {isUser && (
        <div className="avatar-wrapper user-avatar">
          <img src={user} alt="User Avatar" />
        </div>
      )}
    </div>
  )
}

export default Message