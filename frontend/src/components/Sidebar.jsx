import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewConversation,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className={`sidebar ${isHome ? 'sidebar-disabled' : ''}`}>
      <div className="sidebar-header">
        <h1 
          className="sidebar-title-clickable"
          onClick={() => navigate('/')}
          title="Go to home"
        >
          LLM Council
        </h1>
        <button 
          className="new-conversation-btn" 
          onClick={onNewConversation}
          disabled={isHome}
        >
          + New Conversation
        </button>
      </div>

      <div className="conversation-list">
        {conversations.length === 0 ? (
          <div className="no-conversations">No conversations yet</div>
        ) : (
          conversations.map((conv) => (
            <div
              key={conv.id}
              className={`conversation-item ${
                conv.id === currentConversationId ? 'active' : ''
              }`}
              onClick={() => {
                if (!isHome) {
                  onSelectConversation(conv.id);
                } else {
                  navigate('/chat');
                  setTimeout(() => onSelectConversation(conv.id), 100);
                }
              }}
            >
              <div className="conversation-title">
                {conv.title || 'New Conversation'}
              </div>
              <div className="conversation-meta">
                {conv.message_count} messages
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
