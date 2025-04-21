'use client';

import { useEffect } from 'react';
import { useVoiceChat } from '@/hooks/useVoiceChat';
import { useApp } from '@/contexts/AppContext';
import { UserRole } from '@/types/prompt'; // Keep UserRole
import { useTranslations } from 'next-intl';

interface ControlPanelProps {
  role: UserRole;
}

export function ControlPanel({ role }: ControlPanelProps) {
  const t = useTranslations(); // Use root namespace or specific if needed
  const { start, stop, toggleMute, isActive, isMuted } = useVoiceChat();
  const { state, dispatch } = useApp();

  // Force set the diagram prompt based on the role
  useEffect(() => {
    const diagramPromptId = role === 'seller' ? 'aiAsBuyer_diagram' : 'aiAsSeller_diagram';
    dispatch({ type: 'SET_PROMPT', payload: diagramPromptId });
    // Intentionally run only on mount and when role changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, dispatch]);

  // Removed handlePromptChange and getTranslatedPromptOption as they are no longer needed

  return (
    <div className="flex flex-col gap-4 p-4 bg-gray-100 rounded-lg">
      {/* Control Buttons */}
      <div className="flex gap-4">
        <button
          onClick={start}
          disabled={isActive}
          className={`px-4 py-2 rounded-md text-white ${
            isActive ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'
          }`}
        >
          {t('ControlPanel.start')} {/* Use specific namespace */}
        </button>

        <button
          onClick={stop}
          disabled={!isActive}
          className={`px-4 py-2 rounded-md text-white ${
            !isActive ? 'bg-gray-400' : 'bg-red-500 hover:bg-red-600'
          }`}
        >
          {t('ControlPanel.stop')} {/* Use specific namespace */}
        </button>

        <button
          onClick={toggleMute}
          disabled={!isActive}
          className={`px-4 py-2 rounded-md text-white ${
            !isActive
              ? 'bg-gray-400'
              : isMuted
              ? 'bg-yellow-500 hover:bg-yellow-600'
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {isMuted ? t('ControlPanel.unmute') : t('ControlPanel.mute')} {/* Use specific namespace */}
        </button>
      </div>

      {/* Prompt Selection Buttons Removed */}
    </div>
  );
}