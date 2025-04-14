'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

export default function Demo() {
  const t = useTranslations('RoleSelection');
  const router = useRouter();
  const locale = useLocale();

  const navigateToRole = (role: 'seller' | 'buyer') => {
    router.push(`/${locale}/demo/${role}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600">
            {t('subtitle')}
          </p>
          <br/>
          <p className="text-xl text-gray-600">
            {t('subtitle2')}
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Seller Role Card */}
          <button
            onClick={() => navigateToRole('seller')}
            className="transform hover:scale-105 transition-transform duration-300 text-left cursor-pointer"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">💼</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {t('seller.title')}
                </h2>
                <p className="text-gray-600">
                  {t('seller.description')}
                </p>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  {t('seller.benefit1')}
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  {t('seller.benefit2')}
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  {t('seller.benefit3')}
                </li>
              </ul>
            </div>
          </button>

          {/* Buyer Role Card */}
          <button
            onClick={() => navigateToRole('buyer')}
            className="transform hover:scale-105 transition-transform duration-300 text-left cursor-pointer"
          >
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">🎯</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {t('buyer.title')}
                </h2>
                <p className="text-gray-600">
                  {t('buyer.description')}
                </p>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  {t('buyer.benefit1')}
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  {t('buyer.benefit2')}
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span>
                  {t('buyer.benefit3')}
                </li>
              </ul>
            </div>
          </button>
        </div>
      </div>
    </main>
  );
}