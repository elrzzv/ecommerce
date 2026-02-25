import { useState } from 'react'
import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import RobotProfileImage from './assets/robot.png';
import './App.css'


function App() {
  const [chatMessages, setChatMessages] = useState([]);
  const title = `${chatMessages.length} Messages`;

  return (
    <>
      <title>{title}</title>
      <link rel="icon" type="image/svg+xml" href={RobotProfileImage} />

      <div className="app-container">

        {(chatMessages.length === 0) ?
          <p className='welcome-message chat-messages-container'>
            Welcome to the Chatbot! Send a message using the textbox below.
          </p> :

          <ChatMessages
            chatMessages={chatMessages}
          />
        }

        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />

      </div>
    </>
  )
}


export default App
