'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { Config, AppState, ChatMessage, Step } from '@/types/config';
import { PromptType } from '@/types/prompt';

interface AppContextType {
  state: AppState;
  config: Config;
  dispatch: React.Dispatch<AppAction>;
}

export type AppAction =
  | { type: 'SET_ACTIVE'; payload: boolean }
  | { type: 'SET_MUTED'; payload: boolean }
  | { type: 'ADD_ERROR'; payload: { message: string; source: string } }
  | { type: 'UPDATE_TOKENS'; payload: number }
  | { type: 'UPDATE_COST'; payload: number }
  | { type: 'SET_CURRENT_RESPONSE'; payload: string }
  | { type: 'FINALIZE_CURRENT_RESPONSE' }
  | { type: 'UPDATE_CONFIG'; payload: Partial<Config> }
  | { type: 'SET_PROMPT'; payload: PromptType }
  | { type: 'ADD_MESSAGE'; payload: ChatMessage }
  | { type: 'UPDATE_STEP'; payload: { index: number; completed: boolean } }
  | { type: 'UPDATE_LAST_MESSAGE'; payload: { role: 'user' | 'assistant'; content: string } }
  | { type: 'CLEAR_MESSAGES' }
  | { type: 'ADD_DEBUG'; payload: { message: string; type: 'info' | 'warning' | 'error' } };

const defaultConfig: Config = {
  model: 'gpt-4o-mini-realtime-preview-2024-12-17',
  voice: 'alloy',
  temperature: 0.7,
  max_tokens: 200,
  instructions: 'You are a friendly assistant.', // This might be overridden by specific prompts
  selectedPrompt: 'aiAsSeller_diagram',
};

const initialState: AppState = {
  isActive: false,
  totalCost: 0,
  totalTokens: 0,
  isMuted: false,
  errors: [],
  currentResponse: '',
  messages: [],
  debugMessages: [],
  steps: [
    { name: "Introduction & Permission", completed: false },
    { name: "Discovery Questions", completed: false },
    { name: "Pain Point Identification", completed: false },
    { name: "Value Proposition", completed: false },
    { name: "Handle Objections", completed: false },
  ],
  selectedPrompt: defaultConfig.selectedPrompt, // Use default from config
};

const AppContext = createContext<AppContextType | undefined>(undefined);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ACTIVE':
      // Clear messages when starting a new session
      return {
        ...state,
        isActive: action.payload,
        messages: action.payload ? [] : state.messages, // Clear only when setting active to true
        errors: action.payload ? [] : state.errors, // Clear errors on start
        currentResponse: action.payload ? '' : state.currentResponse, // Clear response on start
        totalCost: action.payload ? 0 : state.totalCost, // Reset cost on start
        totalTokens: action.payload ? 0 : state.totalTokens, // Reset tokens on start
      };
    case 'SET_MUTED':
      return { ...state, isMuted: action.payload };
    case 'ADD_ERROR':
      return {
        ...state,
        errors: [
          { time: new Date(), ...action.payload },
          ...state.errors.slice(0, 9),
        ],
      };
    case 'UPDATE_TOKENS':
      return { ...state, totalTokens: state.totalTokens + action.payload };
    case 'UPDATE_COST':
      // Assuming cost is cumulative per session, reset on start handled in SET_ACTIVE
      return { ...state, totalCost: state.totalCost + action.payload }; // Accumulate cost
    case 'SET_CURRENT_RESPONSE':
      return { ...state, currentResponse: action.payload };
    case 'FINALIZE_CURRENT_RESPONSE': // Handle finalizing the response
      if (state.currentResponse) {
        const finalMessage: ChatMessage = {
          id: Date.now().toString(), // Simple ID for now
          role: 'assistant',
          content: state.currentResponse,
          type: 'text',
          timestamp: new Date(),
        };
        return {
          ...state,
          messages: [...state.messages, finalMessage],
          currentResponse: '', // Clear current response after adding
        };
      }
      return state; // No change if no current response
    case 'SET_PROMPT':
      return { ...state, selectedPrompt: action.payload };
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };
    case 'UPDATE_LAST_MESSAGE': // This might need adjustment depending on usage
      const { role, content } = action.payload;
      const messages = [...state.messages];
      const lastMessageIndex = messages.findLastIndex(m => m.role === role);
      if (lastMessageIndex !== -1) {
        messages[lastMessageIndex] = {
          ...messages[lastMessageIndex],
          content,
        };
      }
      return {
        ...state,
        messages,
      };
    case 'UPDATE_STEP':
      return {
        ...state,
        steps: state.steps.map((step, idx) =>
          idx === action.payload.index
            ? { ...step, completed: action.payload.completed }
            : step
        ),
      };
    case 'CLEAR_MESSAGES': // Handle clearing messages
      return { ...state, messages: [], currentResponse: '' };
    case 'ADD_DEBUG':
      return {
        ...state,
        debugMessages: [
          {
            timestamp: new Date().toLocaleTimeString(),
            message: action.payload.message,
            type: action.payload.type,
          },
          ...state.debugMessages.slice(0, 49),
        ],
      };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = {
    state,
    config: defaultConfig, // Config is static for now
    dispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Hooks remain the same
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export function useAppState() {
  const { state } = useApp();
  return state;
}

export function useAppConfig() {
  const { config } = useApp();
  return config;
}

export function useAppDispatch() {
  const { dispatch } = useApp();
  return dispatch;
}