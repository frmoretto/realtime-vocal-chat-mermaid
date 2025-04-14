import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { getMessages } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { LocaleWrapper } from '@/components/LocaleWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sales Sparring Partner - AI Conversational Training',
  description: 'Virtual sales partner: improve your conversation skills with artificial intelligence',
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  const locale = await getLocale();
  return (
    <html>
      <body className={inter.className}>
        {/* Pass locale explicitly */}
        <LocaleWrapper messages={messages} locale={locale}>
          {children}
        </LocaleWrapper>
      </body>
    </html>
  );
}
