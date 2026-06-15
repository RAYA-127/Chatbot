import React, { useState } from 'react'
import Chatbot from './Chatbot'
import { days } from './days'

const Button = ({ chatMsgs, setChatMsgs }) => {
  const [userMsg, setUserMsg] = useState('')

  function HandlingInput (e){
    setUserMsg(e.target.value);
  }

  function SendMsg (){
    if (userMsg.trim()   === '') 
      return;

    const userMessageObj = {
      message: userMsg,
      sender: 'user',
      id: crypto.randomUUID(),
      time: days().valueOf()
    };

    setChatMsgs((prevMsgs) => [...prevMsgs, userMessageObj]);
    
    const currentUserMsg = userMsg;
    setUserMsg('');

    setTimeout(() => {
      const response = Chatbot.getResponse(currentUserMsg);
      const botMessageObj = {
        message: response,
        sender: 'chatbox', 
        id: crypto.randomUUID(),
        time: days().valueOf()
      };
      setChatMsgs((prevMsgs) => [...prevMsgs, botMessageObj]);
    }, 600);
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      SendMsg();
    }
  };

  return (
    <div className="input-container">
      <input 
        placeholder='Type a message...' 
        className='chat-input' 
        type='text'
        value={userMsg}
        onChange={HandlingInput}
        onKeyDown={handleKeyDown}
      />
      <button className='send-button' onClick={SendMsg} aria-label="Send message">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </button>
    </div>
  )
}

export default Button