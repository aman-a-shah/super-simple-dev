import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages';
import './App.css'

function App() {
  const array = useState([{
    message:'hello chatbot', 
    sender: 'user',
    id: 'id1'
  }, {
    message: 'hello! how can i help?', 
    sender: 'robot',
    id: 'id2'
  }, {
    message: "can you tell me today's date?", 
    sender: 'user',
    id: 'id3'
  }, {
    message: 'today is october 12',
    sender: 'robot',
    id: 'id4'
  }]);
  const [chatMessages, setChatMessages] = array;

  return (
    <div className="app-container">
      <ChatMessages 
        chatMessages = {chatMessages}
      />
      <ChatInput 
        chatMessages = {chatMessages}
        setChatMessages = {setChatMessages}
      />
    </div>
  );
}

export default App
