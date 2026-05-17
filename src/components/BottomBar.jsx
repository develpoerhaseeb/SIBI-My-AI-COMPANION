import { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import { fetchGroqReply, resolveGroqApiKey, getGroqErrorMessage } from '../utils/groqClient';
import '../styles/bottombar.css';

export default function BottomBar({ config, onMessageSent }) {
  const [text, setText] = useState('');
  const [micActive, setMicActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const { data, save } = useStorage('chat.json', { messages: [] });

  const send = async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    const sessionWithUser = [...(data.messages || []), userMsg];
    setText('');
    setLoading(true);

    await save({ messages: sessionWithUser });
    onMessageSent?.();

    try {
      const apiKey = resolveGroqApiKey(config);
      const replyText = await fetchGroqReply(apiKey, sessionWithUser);
      const sibiMsg = {
        id: `s-${Date.now()}`,
        role: 'sibi',
        text: replyText,
        timestamp: Date.now(),
      };
      await save({ messages: [...sessionWithUser, sibiMsg] });
    } catch (error) {
      const sibiMsg = {
        id: `s-${Date.now()}`,
        role: 'sibi',
        text: getGroqErrorMessage(error),
        timestamp: Date.now(),
      };
      await save({ messages: [...sessionWithUser, sibiMsg] });
    } finally {
      setLoading(false);
      onMessageSent?.();
    }
  };

  const toggleMic = () => {
    setMicActive((v) => !v);
    if (!micActive) {
      setText('Voice input ready ? speak now...');
    }
  };

  return (
    <footer className="bottombar panel-border">
      <button
        type="button"
        className={`mic-btn ${micActive ? 'mic-active' : ''}`}
        onClick={toggleMic}
        disabled={loading}
        aria-label="Microphone"
      >
        MIC
      </button>
      <input
        className="bottom-input"
        placeholder={loading ? 'SIBI IS THINKING...' : 'TRANSMIT MESSAGE TO SIBI...'}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && !loading && send()}
        disabled={loading}
      />
      <button type="button" className="send-btn" onClick={send} disabled={loading}>
        {loading ? 'SYNC...' : 'SEND'}
      </button>
    </footer>
  );
}
