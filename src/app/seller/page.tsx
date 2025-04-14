"use client"; // Move "use client" to the top

import { ControlPanel } from '@/components/ControlPanel';
import { ChatMessages } from '@/components/ChatMessages';
import { StatusBar } from '@/components/StatusBar';
import { DebugPanel } from '@/components/DebugPanel';
import { ClientProvider } from '@/components/ClientProvider';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

// Client Component to handle translations and client-side logic
function SellerClientComponent() {
  const t = useTranslations('HomePage');
  return ( // Ensure only one return
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center mb-8">
          <Link href="/" className="text-blue-500 hover:text-blue-700 flex items-center">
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
  );
}

// Server Component remains simple, wraps the Client Component
export default function SellerPage() {
  return (
    <ClientProvider>
      <SellerClientComponent />
    </ClientProvider>
  );
}