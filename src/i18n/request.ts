import { getRequestConfig } from 'next-intl/server';
 
export default getRequestConfig(async ({ locale = 'en' }) => {
  const validLocale = locale as string;
  
  return {
    locale: validLocale,
    messages: (await import(`../../messages/${validLocale}.json`)).default
  };
});