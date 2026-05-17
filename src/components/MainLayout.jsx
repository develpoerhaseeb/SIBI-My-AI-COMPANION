import { useState } from 'react';
import BackgroundEffects from './BackgroundEffects';
import TopBar from './TopBar';
import ChatPanel from './ChatPanel';
import AvatarCenter from './AvatarCenter';
import BottomBar from './BottomBar';
import '../styles/layout.css';

export default function MainLayout({ config }) {
  const [chatRefresh, setChatRefresh] = useState(0);

  return (
    <div className="main-layout">
      <BackgroundEffects />
      <TopBar />
      <div className="main-content">
        <ChatPanel
          typingSpeed={config?.settings?.typingSpeed ?? 30}
          refreshKey={chatRefresh}
        />
        <AvatarCenter />
      </div>
      <BottomBar
        config={config}
        onMessageSent={() => setChatRefresh((k) => k + 1)}
      />
    </div>
  );
}
