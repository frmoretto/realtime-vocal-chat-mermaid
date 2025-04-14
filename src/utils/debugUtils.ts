'use client';

import { AppAction } from '@/contexts/AppContext'; // Import the action type

export function checkEnvironmentVariables(dispatch: React.Dispatch<AppAction>) { // Use the imported type
  const addDebug = (message: string, type: 'info' | 'warning' | 'error' = 'info') => {
    // Ensure the dispatched action matches the AppAction type
    dispatch({ type: 'ADD_DEBUG', payload: { message, type } });
  };

  // Check for API key
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
  if (!apiKey) {
    addDebug('OpenAI API key is missing!', 'error');
  } else {
    addDebug('OpenAI API key is configured', 'info');
    // Add a masked version of the key for verification
    const maskedKey = `${apiKey.substring(0, 5)}...${apiKey.substring(apiKey.length - 5)}`;
    addDebug(`API Key format: ${maskedKey}`, 'info');
  }

  // Log all available NEXT_PUBLIC environment variables
  const publicEnvVars = Object.keys(process.env).filter(key => key.startsWith('NEXT_PUBLIC_'));
  addDebug(`Found ${publicEnvVars.length} public environment variables`, 'info');
  publicEnvVars.forEach(key => {
    addDebug(`Environment variable present: ${key}`, 'info');
  });
}