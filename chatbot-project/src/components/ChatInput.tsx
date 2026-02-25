import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css'

type chatMessagesType = {
  message: string;
  sender: string;
  id: string
}[]

type ChatInputProps = {
  chatMessages: chatMessagesType,
  setChatMessages: (chatMessages: chatMessagesType) => void
}

function ChatInput({ chatMessages, setChatMessages }: ChatInputProps) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleChangeSaveInputText(event: React.ChangeEvent<HTMLInputElement>) {
    setInputText(event.target.value);
    return;
  }

  function handleKeyDownSaveInputText(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !isLoading) {
      sendMessage();
    } else if (event.key === 'Escape') {
      setInputText('');
    }
    return;
  }

  async function sendMessage() {
    if (isLoading) return;

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      },
      {
        message: 'Loading...',
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]

    setChatMessages(newChatMessages);
    setInputText('');

    setIsLoading(true);
    const response = await Chatbot.getResponseAsync(inputText);

    newChatMessages.pop();

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setIsLoading(false);
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size={30}
        onChange={handleChangeSaveInputText}
        onKeyDown={handleKeyDownSaveInputText}
        value={inputText}
        className="chat-input"
      />

      <button onClick={sendMessage} className="send-button">
        Send
      </button>
    </div>
  );
}

export default ChatInput