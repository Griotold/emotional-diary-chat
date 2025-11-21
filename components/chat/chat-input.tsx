'use client';

import { useState, KeyboardEvent } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isDisabled?: boolean;
  isLoading?: boolean;
  placeholder?: string;
}

export function ChatInput({
  onSendMessage,
  isDisabled = false,
  isLoading = false,
  placeholder = "메시지를 입력하세요..."
}: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !isDisabled && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <div className="relative flex items-end gap-3">
          {/* Text Input */}
          <div className="flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={isDisabled || isLoading}
              className={cn(
                'w-full resize-none rounded-2xl border border-gray-200 px-4 py-3 text-sm',
                'focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500',
                'dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400',
                'dark:focus:border-blue-400 dark:focus:ring-blue-400',
                'max-h-32 min-h-[2.75rem]',
                (isDisabled || isLoading) && 'opacity-50 cursor-not-allowed'
              )}
              rows={1}
              style={{
                height: 'auto',
                minHeight: '2.75rem',
                maxHeight: '8rem',
              }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 128) + 'px';
              }}
            />
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!message.trim() || isDisabled || isLoading}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full',
              'bg-blue-600 text-white transition-colors hover:bg-blue-700',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600',
              'dark:bg-blue-500 dark:hover:bg-blue-600 dark:disabled:hover:bg-blue-500'
            )}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Helper Text */}
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          <span className="hidden sm:inline">Enter로 전송, Shift+Enter로 줄바꿈</span>
          <span className="sm:hidden">메시지를 입력하고 전송 버튼을 누르세요</span>
        </div>
      </div>
    </div>
  );
}