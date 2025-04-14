'use client';

import { useAppState } from '@/contexts/AppContext';
import { useTranslations } from 'next-intl';

export function MinimalStatusBar() {
  const t = useTranslations('StatusBar');
  const state = useAppState();

  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 rounded-lg text-sm">
      <div className="flex gap-2">
        <span className="font-medium">{t('statusLabel')}</span>
        <span>{state.isActive ? t('statusActive') : t('statusReady')}</span>
      </div>

      <div className="flex gap-4">
        <div>
          <span className="font-medium">{t('micLabel')}</span>
          <span className="ml-2">
            {state.isMuted ? (
              <>
                {t('micMuted')} <span className="ml-2 text-yellow-600">({t('micWarning')})</span>
              </>
            ) : (
              t('micActive')
            )}
          </span>
        </div>
      </div>
    </div>
  );
}