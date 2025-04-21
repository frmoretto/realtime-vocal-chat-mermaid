import { StepsProgress } from '@/components/StepsProgress';
import { ControlPanel } from '@/components/ControlPanel';
import { ChatMessages } from '@/components/ChatMessages';
import { MinimalStatusBar } from '@/components/MinimalStatusBar';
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
          <div className="max-w-[1400px] mx-auto">
            {/* Header with Back Button */}
            <div className="mb-8">
              <Link
                href={`/challenge`}
                className="text-blue-500 hover:text-blue-700 flex items-center"
              >
                <span className="mr-2">←</span> {t('backToHome')}
              </Link>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Challenge Instructions */}
              <div className="space-y-6">
                <header>
                  <div className="bg-green-100 text-green-800 px-6 py-2 rounded-lg inline-block mb-4">
                    <span className="font-bold">$100 Prize Challenge!</span>
                  </div>
                  <h1 className="text-3xl font-bold text-purple-900">
                    Price Information Challenge
                  </h1>
                  <p className="text-purple-700 mt-2">
                    Win $100 by getting pricing before completing all required steps!
                  </p>
                </header>
                
                <StepsProgress />
                
                <ChallengeRules />
              </div>

              {/* Right Column - Interactive Area */}
              <div className="space-y-6">
                {/* Controls and Status */}
                <div className="bg-white shadow-lg rounded-lg p-6">
                  <ControlPanel role="buyer" />
                  <MinimalStatusBar />
                </div>

                {/* Chat and Debug Area */}
                <div className="bg-white shadow-lg rounded-lg p-6">
                  <div className="space-y-4">
                    <ChatMessages />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </ClientProvider>
    </AppProvider>
  );
}