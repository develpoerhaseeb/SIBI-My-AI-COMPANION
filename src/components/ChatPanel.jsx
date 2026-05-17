import { useState, useEffect, useRef } from 'react';
import { useStorage } from '../hooks/useStorage';
import TypingMessage from './TypingMessage';
import '../styles/chat.css';

export default function ChatPanel({ typingSpeed = 30, refreshKey = 0 }) {
  const defaultChat = {
    messages: [{
      id: 'welcome',
      role: 'sibi',
      text: 'Neural link established. I am SIBI — your AI companion. How may I assist you today?',
      timestamp: 0,
    }],
  };
  const { data, loaded, reload } = useStorage('chat.json', defaultChat);

  useEffect(() => {
    if (refreshKey > 0) reload();
  }, [refreshKey, reload]);
  const [typingId, setTypingId] = useState(null);
  const scrollRef = useRef(null);
  const messages = data.messages || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typingId, refreshKey]);

  useEffect(() => {
    if (loaded && messages.length) {
      const last = messages[messages.length - 1];
      if (last.role === 'sibi') setTypingId(last.id);
    }
  }, [loaded, messages.length, refreshKey]);

  return (
    <aside className="chat-panel panel-border">
      <h2 className="panel-title glow-text">NEURAL LINK</h2>
      <div className="chat-spark chat-spark-tl" />
      <div className="chat-spark chat-spark-br" />
      <div className="chat-messages" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble chat-${msg.role}`}>
            <span className="chat-role">{msg.role === 'sibi' ? 'SIBI' : 'USER'}</span>
            {msg.role === 'sibi' && msg.id === typingId ? (
              <TypingMessage
                text={msg.text}
                speed={typingSpeed}
                onComplete={() => setTypingId(null)}
              />
            ) : (
              msg.text
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
