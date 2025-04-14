// Extend the Next.js types to handle dynamic route params properly
import 'next';
import type { ReactNode } from 'react';

declare module 'next' {
  interface LayoutProps {
    children: ReactNode;
    params: {
      locale: string;
    };
  }
}