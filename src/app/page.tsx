'use client';

import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col">
      <div className="flex justify-end p-4">
        <LanguageSwitcher />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-6">
        vocalassistants.com
        </h1>
        <p className="text-3xl text-gray-600">
          Coming soon
        </p>
      </div>
    </main>
  );
}