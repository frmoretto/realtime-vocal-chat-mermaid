import { PromptType } from './prompt';

export interface Step {
  name: string;
  completed: boolean;
}

export interface Config {
  model: string;
  voice: string;
  temperature: number;
  max_tokens: number;
  instructions: string;
  selectedPrompt: PromptType;
}

export interface DebugMessage {
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  type: 'text' | 'transcript';
  timestamp: Date;
}

export interface AppState {
  isActive: boolean;
  totalCost: number;
  totalTokens: number;
  isMuted: boolean;
  errors: Array<{
    time: Date;
    message: string;
    source: string;
  }>;
  currentResponse: string;
  messages: ChatMessage[];
  debugMessages: DebugMessage[];
  selectedPrompt: PromptType;
  steps: Step[];
}