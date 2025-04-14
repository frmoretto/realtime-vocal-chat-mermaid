'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { locales } from '@/navigation';

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;
    
    // Get the path without the locale prefix
    let pathWithoutLocale = pathname;
    locales.forEach(loc => {
      if (pathname.startsWith(`/${loc}/`)) {
        pathWithoutLocale = pathname.replace(`/${loc}`, '');
      } else if (pathname === `/${loc}`) {
        pathWithoutLocale = '/';
      }
    });

    // If we're at root path, just use the locale
    if (pathWithoutLocale === '/') {
      router.replace(`/${nextLocale}`);
      return;
    }

    // Otherwise, combine locale with path
    router.replace(`/${nextLocale}${pathWithoutLocale}`);
  };

  return (
    <div className="flex items-center">
      <label htmlFor="language-select" className="mr-2 text-sm font-medium">Language:</label>
      <select
        id="language-select"
        value={currentLocale}
        onChange={handleChange}
        className="p-1 border border-gray-300 rounded-md text-sm bg-white"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {locale === 'it' ? 'Italiano' : 'English'}
          </option>
        ))}
      </select>
    </div>
  );
}