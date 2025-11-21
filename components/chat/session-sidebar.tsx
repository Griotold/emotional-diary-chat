'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChatSession } from '@/lib/types';
import { ChatStorage } from '@/lib/storage';

interface SessionSidebarProps {
  currentSessionId: string | null;
  onSessionSelect: (sessionId: string) => void;
  onNewSession: () => void;
  onSessionDelete: (sessionId: string) => void;
  onOpenSettings: () => void;
}

export function SessionSidebar({
  currentSessionId,
  onSessionSelect,
  onNewSession,
  onSessionDelete,
  onOpenSettings,
}: SessionSidebarProps) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    const loadSessions = () => {
      const loadedSessions = ChatStorage.getSessions();
      setSessions(loadedSessions);
    };
    
    loadSessions();
  }, []);

  const loadSessions = () => {
    const loadedSessions = ChatStorage.getSessions();
    setSessions(loadedSessions);
  };

  const handleDeleteSession = (sessionId: string) => {
    if (deleteConfirm === sessionId) {
      onSessionDelete(sessionId);
      setDeleteConfirm(null);
      loadSessions();
    } else {
      setDeleteConfirm(sessionId);
      // Reset confirm after 3 seconds
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  if (isCollapsed) {
    return (
      <div className="flex h-full w-12 flex-col border-r bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
        <button
          onClick={() => setIsCollapsed(false)}
          className="flex h-12 items-center justify-center border-b hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-700"
        >
          <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </button>
        
        <button
          onClick={onNewSession}
          className="flex h-12 items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
          title="새 상담 시작"
        >
          <Plus className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </button>

        <button
          onClick={onOpenSettings}
          className="flex h-12 items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
          title="설정"
        >
          <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full w-80 flex-col border-r bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
          상담 기록
        </h2>
        <button
          onClick={() => setIsCollapsed(true)}
          className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-600"
        >
          <ChevronLeft className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* New Session Button */}
      <div className="p-4">
        <button
          onClick={onNewSession}
          className="flex w-full items-center gap-3 rounded-lg border border-gray-300 p-3 text-left hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
        >
          <Plus className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          <span className="font-medium text-gray-900 dark:text-gray-100">
            새 상담 시작
          </span>
        </button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto">
        {sessions.length === 0 ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            <MessageSquare className="mx-auto mb-2 h-8 w-8" />
            <p className="text-sm">아직 상담 기록이 없습니다</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {sessions.map((session) => (
              <div
                key={session.id}
                className={cn(
                  'group relative flex cursor-pointer flex-col rounded-lg p-3 hover:bg-gray-100 dark:hover:bg-gray-700',
                  currentSessionId === session.id && 
                    'bg-blue-50 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800'
                )}
                onClick={() => onSessionSelect(session.id)}
              >
                {/* Session Title */}
                <h3 className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                  {session.title}
                </h3>
                
                {/* Last Message Time */}
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {format(session.lastMessageAt, 'MM월 dd일 HH:mm', { locale: ko })}
                </p>

                {/* Message Count */}
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {session.messages.length}개 메시지
                </p>

                {/* Delete Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteSession(session.id);
                  }}
                  className={cn(
                    'absolute right-2 top-2 rounded p-1 opacity-0 transition-opacity group-hover:opacity-100',
                    deleteConfirm === session.id
                      ? 'bg-red-100 text-red-600 opacity-100 dark:bg-red-900/50 dark:text-red-400'
                      : 'hover:bg-gray-200 text-gray-500 dark:hover:bg-gray-600 dark:text-gray-400'
                  )}
                  title={deleteConfirm === session.id ? '다시 클릭하여 삭제' : '상담 기록 삭제'}
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t p-4 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            모든 대화는 브라우저에만 저장됩니다
          </p>
          <button
            onClick={onOpenSettings}
            className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-600"
            title="설정"
          >
            <Settings className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}