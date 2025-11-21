'use client';

import { useState } from 'react';
import { 
  X, 
  Sun, 
  Moon, 
  Monitor,
  Type,
  Trash2,
  Download
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/lib/theme-context';
import { ChatStorage } from '@/lib/storage';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { preferences, updatePreferences } = useTheme();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleClearData = () => {
    if (showDeleteConfirm) {
      ChatStorage.clearAllSessions();
      setShowDeleteConfirm(false);
      onClose();
      // Reload the page to reset the app state
      window.location.reload();
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 5000);
    }
  };

  const handleExportData = () => {
    const data = ChatStorage.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `counseling-sessions-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-gray-800">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            설정
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Theme Settings */}
          <div>
            <h3 className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-100">
              테마 설정
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => updatePreferences({ theme: 'light' })}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-lg border p-3',
                  preferences.theme === 'light'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Sun className="h-5 w-5" />
                <span className="text-xs">밝음</span>
              </button>
              
              <button
                onClick={() => updatePreferences({ theme: 'dark' })}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-lg border p-3',
                  preferences.theme === 'dark'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Moon className="h-5 w-5" />
                <span className="text-xs">어두움</span>
              </button>
              
              <button
                onClick={() => updatePreferences({ theme: 'system' })}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-lg border p-3',
                  preferences.theme === 'system'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Monitor className="h-5 w-5" />
                <span className="text-xs">시스템</span>
              </button>
            </div>
          </div>

          {/* Font Size Settings */}
          <div>
            <h3 className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-100">
              글꼴 크기
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => updatePreferences({ fontSize: 'small' })}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg border p-3',
                  preferences.fontSize === 'small'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Type className="h-4 w-4" />
                <span className="text-xs">작게</span>
              </button>
              
              <button
                onClick={() => updatePreferences({ fontSize: 'medium' })}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg border p-3',
                  preferences.fontSize === 'medium'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Type className="h-5 w-5" />
                <span className="text-xs">보통</span>
              </button>
              
              <button
                onClick={() => updatePreferences({ fontSize: 'large' })}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg border p-3',
                  preferences.fontSize === 'large'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Type className="h-6 w-6" />
                <span className="text-xs">크게</span>
              </button>
            </div>
          </div>

          {/* Data Management */}
          <div>
            <h3 className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-100">
              데이터 관리
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={handleExportData}
                className="flex w-full items-center gap-3 rounded-lg border border-gray-200 p-3 text-left hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
              >
                <Download className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    데이터 내보내기
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    상담 기록을 JSON 파일로 저장
                  </div>
                </div>
              </button>
              
              <button
                onClick={handleClearData}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg border p-3 text-left',
                  showDeleteConfirm
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'border-gray-200 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                )}
              >
                <Trash2 className={cn(
                  'h-5 w-5',
                  showDeleteConfirm ? 'text-red-600' : 'text-gray-600 dark:text-gray-400'
                )} />
                <div>
                  <div className={cn(
                    'text-sm font-medium',
                    showDeleteConfirm ? 'text-red-900 dark:text-red-300' : 'text-gray-900 dark:text-gray-100'
                  )}>
                    {showDeleteConfirm ? '다시 클릭하여 삭제 확인' : '모든 데이터 삭제'}
                  </div>
                  <div className={cn(
                    'text-xs',
                    showDeleteConfirm ? 'text-red-700 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
                  )}>
                    {showDeleteConfirm ? '모든 상담 기록이 영구 삭제됩니다' : '모든 상담 기록 영구 삭제'}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
            <h4 className="mb-2 text-sm font-medium text-blue-900 dark:text-blue-300">
              개인정보 보호
            </h4>
            <p className="text-xs text-blue-800 dark:text-blue-400">
              모든 대화 내용은 브라우저에만 저장되며, 서버로 전송되지 않습니다. 
              브라우저 데이터를 삭제하면 모든 기록이 사라집니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}