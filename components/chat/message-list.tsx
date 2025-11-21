'use client';

import { useEffect, useRef } from 'react';
import { MessageBubble } from './message-bubble';
import { Message } from '@/lib/types';

interface MessageListProps {
  messages: Message[];
  streamingMessage?: string;
  isLoading?: boolean;
}

export function MessageList({ messages, streamingMessage, isLoading = false }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  // Create a temporary message for streaming
  const streamingMessageObj = streamingMessage ? {
    id: 'streaming',
    role: 'assistant' as const,
    content: streamingMessage,
    timestamp: new Date(),
  } : null;

  const displayMessages = [...messages];
  if (streamingMessageObj) {
    displayMessages.push(streamingMessageObj);
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Welcome Message */}
      {messages.length === 0 && !streamingMessage && (
        <div className="flex h-full items-center justify-center p-8">
          <div className="max-w-md text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                <span className="text-2xl font-semibold text-blue-600 dark:text-blue-300">
                  상
                </span>
              </div>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">
              안녕하세요! 심리상담사입니다
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              무엇이든 편하게 말씀해 주세요. 함께 이야기 나누며 도움을 드리겠습니다.
            </p>
          </div>
        </div>
      )}

      {/* Messages */}
      {displayMessages.length > 0 && (
        <div className="mx-auto max-w-4xl">
          {displayMessages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isStreaming={message.id === 'streaming'}
            />
          ))}
        </div>
      )}

      {/* Loading Indicator */}
      {isLoading && !streamingMessage && (
        <div className="flex justify-start px-4 py-6">
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
              <span className="text-sm font-medium text-blue-600 dark:text-blue-300">
                상
              </span>
            </div>
            <div className="flex items-center space-x-1 rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-800">
              <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.3s] dark:bg-gray-400"></div>
              <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.15s] dark:bg-gray-400"></div>
              <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 dark:bg-gray-400"></div>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}