
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  image?: string;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  error: string | null;
}
