import React, { useEffect, useRef } from 'react'
import Message from './Message'

function ArrayChat ({ chatMsgs }){
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMsgs])

  return(
    <div className="messages-container">
      {chatMsgs.map((chatMsg)=>{
        return(
          <Message 
            key={chatMsg.id}
            message={chatMsg.message}
            sender={chatMsg.sender}
            time={chatMsg.time}
          />
        )
      })}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default ArrayChat