import { ControlPanel } from '@/components/ControlPanel';
import { ChatMessages } from '@/components/ChatMessages';
import { StatusBar } from '@/components/StatusBar';
import { DebugPanel } from '@/components/DebugPanel';
import { ClientProvider } from '@/components/ClientProvider';
import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import { AppProvider } from '@/contexts/AppContext';

export default async function SellerPage() {
  const t = await getTranslations('HomePage');
  const locale = await getLocale();

  return (
    <AppProvider>
      <ClientProvider>
        <main className="min-h-screen bg-gray-50 p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center mb-8">
              <Link 
                href={`/${locale}`}
                className="text-blue-500 hover:text-blue-700 flex items-center"
              >
                <span className="mr-2">←</span> {t('backToHome')}
              </Link>
              <header className="text-center flex-grow">
                <h1 className="text-3xl font-bold text-gray-800">
                  {t('sellerTitle')}
                </h1>
                <p className="text-gray-600 mt-2">
                  {t('sellerSubtitle')}
                </p>
              </header>
            </div>

            <ControlPanel role="seller" />
            
            <div className="bg-white shadow-lg rounded-lg p-6">
              <StatusBar />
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