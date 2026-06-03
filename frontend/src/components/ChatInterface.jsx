import React, { useState } from 'react';

function ChatInterface() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: '👋 Hello! I am your CA Office AI Assistant. Ask me anything about the office data — urgent items, appeals, court cases, meetings, and more.' }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const newMessages = [...messages, { sender: 'user', text: userMessage }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (!response.ok) {
        // Show the server's error message directly
        setMessages([...newMessages, { sender: 'bot', text: `⚠️ ${data.detail || 'An error occurred. Please try again.'}` }]);
      } else {
        setMessages([...newMessages, { sender: 'bot', text: data.reply }]);
      }
    } catch (error) {
      setMessages([...newMessages, { sender: 'bot', text: "⚠️ Could not connect to the server. Please make sure the backend is running." }]);
    }

    setIsLoading(false);
  };

  return (
    <div className="chat-box">
      <h2>🤖 AI Assistant</h2>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {isLoading && (
          <div className="message bot">
            <em>Thinking... (fetching live data from Google Sheets and querying AI)</em>
          </div>
        )}
      </div>
      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask a question about the office data..."
          disabled={isLoading}
        />
        <button onClick={sendMessage} disabled={isLoading}>
          {isLoading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
}

export default ChatInterface;