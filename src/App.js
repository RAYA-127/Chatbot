import React, { useState } from 'react';
import './App.css';
import Button from './ChatBox/Button.jsx';
import ArrayChat from './ChatBox/ArrayChat.jsx';

function App() {
  const [chatMsgs, setChatMsgs] = useState([
    // {
    //   message: 'hello chatbot',
    //   sender: 'user',
    //   id: '104',
    //   time: days().valueOf()
    // },
    // {
    //   message: 'Ask me something...',
    //   sender: 'chatbox',
    //   id: '104',
    //   time: days().valueOf()
    // },
    // {
    //   message: 'hello! how can i help you',
    //   sender: 'chatbox',
    //   id: '105',
    //   time: days().valueOf()
    // },
    // {
    //   message: 'can you get me todays date?',
    //   sender: 'user',
    //   id: '106',
    //   time: days().valueOf()
    // },
    // {
    //   message: 'todays date is ' + new Date().toLocaleDateString(),
    //   sender: 'chatbox',
    //   id: '107',
    //   time: days().valueOf()
    // }
  ]);

  return (
    <div className="App">
      <div className="chat-window">
        <header className="chat-header">
          <div className="header-info">
            <div className="status-indicator">
              <span className="status-dot"></span>
            </div>
            <div>
              <h1 className="chat-title">RAYA AI</h1>
              <p className="chat-subtitle">Online • Active Assistant</p>
            </div>
          </div>
        </header>
        <div className="chat-body">
          <ArrayChat chatMsgs={chatMsgs} />
        </div>
        <Button chatMsgs={chatMsgs} setChatMsgs={setChatMsgs} />
      </div>
    </div>
  );
}

export default App;
