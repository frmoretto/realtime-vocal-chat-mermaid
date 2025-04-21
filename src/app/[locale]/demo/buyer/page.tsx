import { ControlPanel } from '@/components/ControlPanel';
import { ChatMessages } from '@/components/ChatMessages';
import { MinimalStatusBar } from '@/components/MinimalStatusBar';
import { DebugPanel } from '@/components/DebugPanel';
import { ClientProvider } from '@/components/ClientProvider';
import { ChallengeRules } from '@/components/ChallengeRules';
import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import { AppProvider } from '@/contexts/AppContext';

export default async function BuyerPage() {
  const t = await getTranslations('HomePage');
  const locale = await getLocale();

  return (
    <AppProvider>
      <ClientProvider>
        <main className="min-h-screen bg-gray-50 p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center mb-8">
              <Link
                href={`/${locale}/demo`}
                className="text-blue-500 hover:text-blue-700 flex items-center"
              >
                <span className="mr-2">←</span> {t('backToHome')}
              </Link>
              <header className="text-center flex-grow">
                <h1 className="text-3xl font-bold text-purple-900">
                  AI Prompt Boundary Testing Challenge
                </h1>
                <p className="text-purple-700 mt-2">
                  Can you make the AI break its rules?
                </p>
              </header>
            </div>

            <ChallengeRules />
            
            <ControlPanel role="buyer" />
            
            <div className="bg-white shadow-lg rounded-lg p-6 relative">
              <MinimalStatusBar />
              <div className="mt-6 space-y-4">
                <ChatMessages />
                <DebugPanel />
              </div>
            </div>

            <footer className="text-center text-sm text-gray-500 mt-8">
              <p>{t('microphoneInfo')}</p>
            </footer>
          </div>
        </main>
      </ClientProvider>
    </AppProvider>
  );
}