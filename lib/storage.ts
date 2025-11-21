import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import { ChatSession, LocalStorageData, Message, UserPreferences } from './types';

const STORAGE_KEY = 'counseling_chat_data';

const defaultPreferences: UserPreferences = {
  theme: 'system',
  fontSize: 'medium',
  autoDeleteDays: 30,
};

export class ChatStorage {
  private static getData(): LocalStorageData {
    if (typeof window === 'undefined') {
      return {
        sessions: [],
        currentSessionId: null,
        userPreferences: defaultPreferences,
      };
    }

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return {
          sessions: [],
          currentSessionId: null,
          userPreferences: defaultPreferences,
        };
      }

      const parsed = JSON.parse(data);
      // Convert date strings back to Date objects
      parsed.sessions = parsed.sessions.map((session: ChatSession) => ({
        ...session,
        createdAt: new Date(session.createdAt),
        lastMessageAt: new Date(session.lastMessageAt),
        messages: session.messages.map((message: Message) => ({
          ...message,
          timestamp: new Date(message.timestamp),
        })),
      }));

      return parsed;
    } catch (error) {
      console.error('Failed to load chat data:', error);
      return {
        sessions: [],
        currentSessionId: null,
        userPreferences: defaultPreferences,
      };
    }
  }

  private static saveData(data: LocalStorageData): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save chat data:', error);
    }
  }

  static createSession(firstMessage?: string): ChatSession {
    const now = new Date();
    const title = firstMessage
      ? firstMessage.substring(0, 30) + (firstMessage.length > 30 ? '...' : '')
      : `상담 ${format(now, 'MM/dd HH:mm')}`;

    const session: ChatSession = {
      id: uuidv4(),
      title,
      messages: [],
      createdAt: now,
      lastMessageAt: now,
    };

    const data = this.getData();
    data.sessions.unshift(session);
    data.currentSessionId = session.id;
    this.saveData(data);

    return session;
  }

  static addMessage(sessionId: string, message: Omit<Message, 'id' | 'timestamp'>): Message {
    const data = this.getData();
    const session = data.sessions.find(s => s.id === sessionId);
    
    if (!session) {
      throw new Error('Session not found');
    }

    const newMessage: Message = {
      id: uuidv4(),
      timestamp: new Date(),
      ...message,
    };

    session.messages.push(newMessage);
    session.lastMessageAt = new Date();

    // Update session title with first user message if it's generic
    if (message.role === 'user' && session.messages.filter(m => m.role === 'user').length === 1) {
      if (session.title.startsWith('상담 ')) {
        session.title = message.content.substring(0, 30) + (message.content.length > 30 ? '...' : '');
      }
    }

    this.saveData(data);
    return newMessage;
  }

  static getSessions(): ChatSession[] {
    return this.getData().sessions;
  }

  static getCurrentSessionId(): string | null {
    return this.getData().currentSessionId;
  }

  static setCurrentSession(sessionId: string): void {
    const data = this.getData();
    data.currentSessionId = sessionId;
    this.saveData(data);
  }

  static getSession(sessionId: string): ChatSession | null {
    const sessions = this.getSessions();
    return sessions.find(s => s.id === sessionId) || null;
  }

  static deleteSession(sessionId: string): void {
    const data = this.getData();
    data.sessions = data.sessions.filter(s => s.id !== sessionId);
    
    if (data.currentSessionId === sessionId) {
      data.currentSessionId = data.sessions.length > 0 ? data.sessions[0].id : null;
    }
    
    this.saveData(data);
  }

  static clearAllSessions(): void {
    const data = this.getData();
    data.sessions = [];
    data.currentSessionId = null;
    this.saveData(data);
  }

  static getPreferences(): UserPreferences {
    return this.getData().userPreferences;
  }

  static updatePreferences(preferences: Partial<UserPreferences>): void {
    const data = this.getData();
    data.userPreferences = { ...data.userPreferences, ...preferences };
    this.saveData(data);
  }

  static exportData(): string {
    return JSON.stringify(this.getData(), null, 2);
  }
}