import { useState } from 'react'
import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'


function App() {

  const [chatMessages, setChatMessages] = useState([]);
  

  return(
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
  )
}


export default App
