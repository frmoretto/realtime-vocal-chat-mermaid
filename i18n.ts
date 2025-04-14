import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from './src/navigation'; // Assuming navigation.ts exists or will be created

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) notFound();

  // Assert locale as string after the check
  const validLocale = locale as string; 

  return {
    locale: validLocale, // Use the asserted locale
    messages: (await import(`./messages/${validLocale}.json`)).default
  };
});