export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  lastMessageAt: Date;
}

export interface LocalStorageData {
  sessions: ChatSession[];
  currentSessionId: string | null;
  userPreferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  autoDeleteDays: number;
}

export interface StreamingState {
  isStreaming: boolean;
  currentMessage: string;
}