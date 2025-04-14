'use client';

import { useAppState } from '@/contexts/AppContext';
import { useTranslations } from 'next-intl'; // Import useTranslations

export function StatusBar() {
  const t = useTranslations('StatusBar'); // Initialize translations
  const state = useAppState();

  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 rounded-lg text-sm">
      <div className="flex gap-2">
        <span className="font-medium">{t('statusLabel')}</span> {/* Use translation */}
        <span>{state.isActive ? t('statusActive') : t('statusReady')}</span> {/* Use translation */}
      </div>

      <div className="flex gap-4">
        <div>
          <span className="font-medium">{t('costLabel')}</span> {/* Use translation */}
          <span className="ml-2">${state.totalCost.toFixed(2)}</span>
        </div>

        <div>
          <span className="font-medium">{t('tokensLabel')}</span> {/* Use translation */}
          <span className="ml-2">{state.totalTokens}</span>
        </div>

        <div>
          <span className="font-medium">{t('micLabel')}</span> {/* Use translation */}
          <span className="ml-2">{state.isMuted ? t('micMuted') : t('micActive')}</span> {/* Use translation */}
        </div>
      </div>
    </div>
  );
}