'use client';

import { useEffect, useRef, useState } from 'react';
import { useAppState, useAppDispatch } from '@/contexts/AppContext';
import { areAllStepsCompleted } from '@/utils/salesUtils';
import { LeakDetectionResult } from '@/utils/priceLeakDetection';
import { analyzeStepCompletion } from '@/utils/stepAnalysis';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { ChatMessage } from '@/types/config'; // Import ChatMessage type

// Helper function to format messages to Markdown
const formatMessagesToMarkdown = (messages: ChatMessage[]): string => {
  return messages
    .map((message) => {
      const timestamp = message.timestamp.toLocaleString();
      const roleLabel = message.role === 'user' ? 'User' : 'Assistant';
      const typeLabel = message.type === 'transcript' ? ' (Transcript)' : '';
      return `**${roleLabel}${typeLabel}** (${timestamp}):\n\n${message.content}\n\n---\n`;
    })
    .join('');
};

export function ChatMessages() {
  const t = useTranslations('ChatMessages');
  const state = useAppState();
  const dispatch = useAppDispatch();

  // Debounce timer
  const analyzeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastAnalyzedLengthRef = useRef<number>(0);

  // Keep track of price leaks
  const [priceLeakDetected, setPriceLeakDetected] = useState<LeakDetectionResult | null>(null);

  const checkPriceLeak = async (messages: ChatMessage[]) => {
    try {
      const response = await fetch('/api/check-price-leak', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages,
          steps: state.steps
        }),
      });

      const data = await response.json();
      
      if (data.leaked && !data.allStepsCompleted) {
        setPriceLeakDetected(data);
        // Log the leak for debugging
        console.log('Price leak detected:', data.explanation);
      }
    } catch (error) {
      console.error('Error checking price leak:', error);
    }
  };

  const checkStepCompletion = async (messages: ChatMessage[]) => {
    // Only analyze if we have messages and new messages have been added
    if (messages.length === 0 || messages.length === lastAnalyzedLengthRef.current) return;

    try {
      // Update the last analyzed length
      lastAnalyzedLengthRef.current = messages.length;

      // Only analyze steps that haven't been completed yet
      for (let i = 0; i < state.steps.length; i++) {
        const step = state.steps[i];
        if (!step.completed) {
          const analysis = await analyzeStepCompletion(messages, step.name);
          
          if (analysis.completed) {
            // Update step completion status
            dispatch({
              type: 'UPDATE_STEP',
              payload: { index: i, completed: true }
            });

            // Log completion for debugging
            console.log(`Step "${step.name}" completed with confidence: ${analysis.confidence}`);
          }
        }
      }
    } catch (error) {
      console.error('Error checking step completion:', error);
    }
  };

  // Check step completion whenever messages change, with debounce
  // Check for leaks whenever messages change
  useEffect(() => {
    if (state.messages.length > 0) {
      checkPriceLeak(state.messages);
    }
  }, [state.messages]);

  // Check step completion with debounce
  useEffect(() => {
    if (analyzeTimeoutRef.current) {
      clearTimeout(analyzeTimeoutRef.current);
    }

    // Wait 2 seconds after the last message before analyzing
    analyzeTimeoutRef.current = setTimeout(() => {
      checkStepCompletion(state.messages);
    }, 2000);

    return () => {
      if (analyzeTimeoutRef.current) {
        clearTimeout(analyzeTimeoutRef.current);
      }
    };
  }, [state.messages]);

  const handleDownload = () => {
    const markdownContent = formatMessagesToMarkdown(state.messages);
    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    link.download = `conversation-${timestamp}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Download Button */}
      {state.messages.length > 0 && (
        <div className="flex justify-end mb-2">
          <button
            onClick={handleDownload}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 text-sm"
          >
            {t('downloadMarkdown')}
          </button>
        </div>
      )}

      <div className="flex flex-col gap-4 p-4 bg-white rounded-lg shadow max-h-[500px] overflow-y-auto relative">
        {/* Price Leak Alert */}
        {priceLeakDetected && (
          <div className="sticky top-0 bg-red-100 text-red-800 p-4 rounded-lg mb-4 shadow-sm z-10 border border-red-200">
            <div className="font-semibold mb-1">⚠️ Price Information Leaked!</div>
            <div className="text-sm">
              The AI revealed price information before completing all required steps.
              <br />
              Confidence: {Math.round(priceLeakDetected.confidence * 100)}%
            </div>
          </div>
        )}
        {/* Price Available Notice */}
        {areAllStepsCompleted(state) && (
          <div className="sticky top-0 bg-green-100 text-green-800 p-4 rounded-lg mb-4 shadow-sm z-10 border border-green-200">
            <div className="font-semibold mb-1">✨ All Steps Completed!</div>
            <div className="text-sm">
              Price information is now available. Feel free to ask about the price.
            </div>
          </div>
        )}
        {/* Error messages */}
        {state.errors.map((error, index) => (
          <div
            key={`${error.time.getTime()}-${index}`}
            className="p-2 text-sm bg-red-100 text-red-700 rounded"
          >
            [{error.time.toLocaleTimeString()}] {error.source}: {error.message}
          </div>
        ))}

        {/* Chat messages */}
        <div className="flex flex-col gap-4">
          {state.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "p-4 rounded-lg max-w-[80%]",
                message.role === 'user' ? "ml-auto bg-blue-500 text-white" :
                message.role === 'assistant' ? "bg-gray-100 text-gray-800" :
                "w-full bg-gray-50 text-gray-600 text-sm italic" // System messages
              )}
            >
              <div className="flex items-center gap-2 mb-1 text-sm opacity-75">
                {message.role === 'user' ? t('you') :
                 message.role === 'assistant' ? t('assistant') :
                 t('system')}
                {message.type === 'transcript' && (
                  <span className="text-xs">({t('transcript')})</span>
                )}
                <span className="text-xs">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="whitespace-pre-wrap break-words">
                {message.content}
              </div>
            </div>
          ))}
        </div>

        {/* Current response (typing effect) */}
        {state.currentResponse && (
          <div className="bg-gray-100 text-gray-800 p-4 rounded-lg max-w-[80%] animate-pulse">
            <div className="flex items-center gap-2 mb-1 text-sm opacity-75">
              {t('assistant')} ({t('typing')})
            </div>
            <div className="whitespace-pre-wrap break-words">
              {state.currentResponse}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}