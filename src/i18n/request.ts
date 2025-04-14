import { getRequestConfig } from 'next-intl/server';
 
export default getRequestConfig(async ({ locale = 'it' }) => {
  const validLocale = locale as string;
  
  return {
    locale: validLocale,
    messages: (await import(`../../messages/${validLocale}.json`)).default
  };
});