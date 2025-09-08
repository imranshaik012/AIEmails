export interface Email {
  id: string;
  from: {
    name: string;
    email: string;
  };
  to: {
    name: string;
    email: string;
  }[];
  subject: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  isStarred: boolean;
  folder: 'inbox' | 'sent' | 'drafts' | 'trash';
  priority: 'high' | 'normal' | 'low';
  category: 'primary' | 'social' | 'promotions' | 'updates' | 'forums';
  aiSummary?: string;
  aiSentiment?: 'positive' | 'neutral' | 'negative';
}

export interface AISuggestion {
  id: string;
  type: 'reply' | 'compose' | 'summary';
  content: string;
  confidence: number;
}

export interface Folder {
  id: string;
  name: string;
  icon: string;
  count: number;
  color?: string;
}