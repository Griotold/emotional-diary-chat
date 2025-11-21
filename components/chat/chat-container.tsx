'use client';

import { useState, useEffect } from 'react';
import { MessageList } from './message-list';
import { ChatInput } from './chat-input';
import { SessionSidebar } from './session-sidebar';
import { SettingsPanel } from '@/components/settings/settings-panel';
import { ChatStorage } from '@/lib/storage';
import { Message, ChatSession, StreamingState } from '@/lib/types';
import { useTheme } from '@/lib/theme-context';

export function ChatContainer() {
  const { preferences } = useTheme();
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [streamingState, setStreamingState] = useState<StreamingState>({
    isStreaming: false,
    currentMessage: '',
  });
  const [showSettings, setShowSettings] = useState(false);

  // Load current session on mount
  useEffect(() => {
    const currentSessionId = ChatStorage.getCurrentSessionId();
    
    if (currentSessionId) {
      const session = ChatStorage.getSession(currentSessionId);
      if (session) {
        setCurrentSession(session);
        setMessages(session.messages);
      }
    }
  }, []);

  const handleSessionSelect = (sessionId: string) => {
    const session = ChatStorage.getSession(sessionId);
    if (session) {
      setCurrentSession(session);
      setMessages(session.messages);
      ChatStorage.setCurrentSession(sessionId);
      setStreamingState({ isStreaming: false, currentMessage: '' });
    }
  };

  const handleNewSession = () => {
    setCurrentSession(null);
    setMessages([]);
    ChatStorage.setCurrentSession('');
    setStreamingState({ isStreaming: false, currentMessage: '' });
  };

  const handleSessionDelete = (sessionId: string) => {
    ChatStorage.deleteSession(sessionId);
    
    // If deleting current session, reset to empty state
    if (currentSession?.id === sessionId) {
      setCurrentSession(null);
      setMessages([]);
      setStreamingState({ isStreaming: false, currentMessage: '' });
    }
  };

  const handleSendMessage = async (content: string) => {
    try {
      // Create session if none exists
      let session = currentSession;
      if (!session) {
        session = ChatStorage.createSession(content);
        setCurrentSession(session);
      }

      // Add user message
      ChatStorage.addMessage(session.id, {
        role: 'user',
        content,
      });

      // Update messages state
      const updatedSession = ChatStorage.getSession(session.id);
      if (updatedSession) {
        setMessages(updatedSession.messages);
      }

      // Start streaming
      setStreamingState({ isStreaming: true, currentMessage: '' });

      // Call AI API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedSession?.messages || [],
          sessionId: session.id,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let assistantMessage = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataString = line.slice(6).trim();
            
            // Skip empty lines or [DONE] markers
            if (!dataString || dataString === '[DONE]') {
              continue;
            }
            
            try {
              const data = JSON.parse(dataString);
              
              if (data.content) {
                assistantMessage += data.content;
                setStreamingState({
                  isStreaming: true,
                  currentMessage: assistantMessage,
                });
              }
            } catch (error) {
              // Only log actual parsing errors, not expected end-of-stream markers
              if (dataString !== '[DONE]') {
                console.error('Failed to parse streaming data:', dataString, error);
              }
            }
          }
        }
      }

      // Finish streaming and add assistant message
      setStreamingState({ isStreaming: false, currentMessage: '' });

      if (assistantMessage.trim()) {
        ChatStorage.addMessage(session.id, {
          role: 'assistant',
          content: assistantMessage.trim(),
        });

        const finalSession = ChatStorage.getSession(session.id);
        if (finalSession) {
          setMessages(finalSession.messages);
        }
      }

    } catch (error) {
      console.error('Error sending message:', error);
      setStreamingState({ isStreaming: false, currentMessage: '' });
      
      // Add error message
      if (currentSession) {
        ChatStorage.addMessage(currentSession.id, {
          role: 'assistant',
          content: '죄송합니다. 일시적인 오류가 발생했습니다. 다시 시도해 주세요.',
        });

        const errorSession = ChatStorage.getSession(currentSession.id);
        if (errorSession) {
          setMessages(errorSession.messages);
        }
      }
    }
  };

  const getFontSizeClass = () => {
    switch (preferences.fontSize) {
      case 'small': return 'text-sm';
      case 'large': return 'text-lg';
      default: return 'text-base';
    }
  };

  return (
    <div className={`flex h-screen bg-white dark:bg-gray-900 ${getFontSizeClass()}`}>
      {/* Sidebar */}
      <SessionSidebar
        currentSessionId={currentSession?.id || null}
        onSessionSelect={handleSessionSelect}
        onNewSession={handleNewSession}
        onSessionDelete={handleSessionDelete}
        onOpenSettings={() => setShowSettings(true)}
      />

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <div className="border-b bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              심리상담 서비스
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {currentSession ? currentSession.title : "안전하고 편안한 상담 환경에서 이야기해 보세요"}
            </p>
          </div>
        </div>

        {/* Messages */}
        <MessageList
          messages={messages}
          streamingMessage={streamingState.currentMessage}
          isLoading={streamingState.isStreaming && !streamingState.currentMessage}
        />

        {/* Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isDisabled={streamingState.isStreaming}
          isLoading={streamingState.isStreaming}
          placeholder="고민이나 감정을 편하게 말씀해 주세요..."
        />
      </div>

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}