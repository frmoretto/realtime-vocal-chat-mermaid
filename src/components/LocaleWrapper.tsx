'use client';

import { NextIntlClientProvider } from 'next-intl';

type Messages = {
  [key: string]: {
    [key: string]: string | { [key: string]: string };
  };
};

type Props = {
  children: React.ReactNode;
  messages: Messages;
  locale: string;
};

// Define default configuration
const defaultConfig = {
  instructions: 'You are a friendly AI assistant.',
  forceEnglish: true
};

export function LocaleWrapper({ children, messages, locale }: Props) {
  // Enhance messages with default instructions for Italian
  const enhancedMessages = {
    ...messages,
    system: {
      ...(messages.system || {}),
      defaultInstructions: defaultConfig.forceEnglish
        ? `${defaultConfig.instructions} Respond in English.`
        : defaultConfig.instructions,
      preferredLanguage: 'en'
    }
  };

  return (
    <NextIntlClientProvider 
      locale={locale} 
      messages={enhancedMessages}
      timeZone="Europe/Rome"
    >
      {children}
    </NextIntlClientProvider>
  );
}