'use client';

import { useEffect } from 'react';
import { useVoiceChat } from '@/hooks/useVoiceChat';
import { useApp } from '@/contexts/AppContext';
import { promptOptions, PromptType, UserRole, getPromptsByRole, PromptOption } from '@/types/prompt'; // Import PromptOption
import { useTranslations } from 'next-intl';

interface ControlPanelProps {
  role: UserRole;
}

export function ControlPanel({ role }: ControlPanelProps) {
  const t = useTranslations(); // Use root namespace or specific if needed
  const { start, stop, toggleMute, isActive, isMuted } = useVoiceChat();
  const { state, dispatch } = useApp();

  // Get role-specific prompts
  const rolePrompts = getPromptsByRole(role);

  // Set default prompt for the role on component mount if needed
  useEffect(() => {
    const currentPromptOption = promptOptions.find(p => p.id === state.selectedPrompt);
    // If no prompt is selected OR the selected prompt is for the wrong role
    if (!currentPromptOption || currentPromptOption.role !== role) {
      // Select the first available prompt for the current role
      if (rolePrompts.length > 0) {
        dispatch({ type: 'SET_PROMPT', payload: rolePrompts[0].id });
      }
    }
    // Intentionally run only on mount and when role changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, dispatch]);

  const handlePromptChange = (promptId: PromptType) => {
    dispatch({ type: 'SET_PROMPT', payload: promptId });
  };


  // Helper to get translated prompt labels/descriptions using namespaces
  const getTranslatedPromptOption = (option: PromptOption) => {
    try {
      // Use the namespaces directly with the translation function
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const label = t(option.labelNamespace as any); // Cast to any if t() expects specific keys
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const description = t(option.descriptionNamespace as any);
      return { label, description };
    } catch (e) {
      // Fallback if translation keys are invalid or missing
      console.warn(`Translation missing for prompt ${option.id}. Namespaces: ${option.labelNamespace}, ${option.descriptionNamespace}. Error: ${e}`);
      // Attempt to generate a fallback label from the ID
      const fallbackLabel = option.id.replace(/aiAs(Buyer|Seller)_/, '').replace(/([A-Z])/g, ' $1').trim();
      return { label: fallbackLabel, description: 'Description unavailable' };
    }
  };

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

      {/* Prompt Selection Buttons */}
      <div className="flex gap-2 flex-wrap">
        {rolePrompts.map((option) => {
          const translatedOption = getTranslatedPromptOption(option);
          return (
            <button
              key={option.id}
              onClick={() => handlePromptChange(option.id)}
              className={`px-4 py-2 rounded-md text-sm text-white ${
                state.selectedPrompt === option.id
                  ? 'bg-purple-600'
                  : 'bg-purple-400 hover:bg-purple-500'
              }`}
              title={translatedOption.description}
            >
              {translatedOption.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}