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
        <div className="message-text">
          {msg === 'clgpic.jpeg' ? (
            <img src={clgpic} alt="Raya's Favorite Pic" className="message-image" />
          ) : msg === 'rayadance.mp4' ? (
            <video src={rayadance} controls className="message-video" />
          ) : msg === 'betta.mp4' ? (
            <video src={betta} controls className="message-video" />
          ) : msg === 'anime.mp4' ? (
            <video src={anime} controls className="message-video" />
          ) : msg === 'chintu1.jpeg' ? (
            <img src={chintu1} alt="Chintu 1" className="message-image" />
          ) : msg === 'chintu2.jpeg' ? (
            <img src={chintu2} alt="Chintu 2" className="message-image" />
          ) : msg === 'rayafav.mp4' ? (
            <video src={rayafav} controls className="message-video" />
           ) : msg === 'lovely.jpeg' ? (
             <img src={lovely} alt="Lovely Pic" className="message-image" />
           ) : (
             msg
           )}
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