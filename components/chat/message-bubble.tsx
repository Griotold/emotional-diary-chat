'use client';

import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { Message } from '@/lib/types';

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export function MessageBubble({ message, isStreaming = false }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        'flex w-full gap-3 px-4 py-6',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
          <span className="text-sm font-medium text-blue-600 dark:text-blue-300">
            상
          </span>
        </div>
      )}

      {/* Message Content */}
      <div
        className={cn(
          'flex max-w-[80%] flex-col gap-2',
          isUser ? 'items-end' : 'items-start'
        )}
      >
        {/* Message Text */}
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-sm leading-relaxed',
            isUser
              ? 'bg-blue-600 text-white dark:bg-blue-500'
              : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100',
            isStreaming && 'animate-pulse'
          )}
        >
          {message.content}
          {isStreaming && (
            <span className="ml-1 inline-block h-3 w-3 animate-bounce rounded-full bg-current opacity-50" />
          )}
        </div>

        {/* Timestamp */}
        <div
          className={cn(
            'text-xs text-gray-500 dark:text-gray-400',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {format(message.timestamp, 'HH:mm', { locale: ko })}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
            나
          </span>
        </div>
      )}
    </div>
  );
}