'use client';

import { AppProvider } from '@/contexts/AppContext';
import { ReactNode, useEffect } from 'react';
import { checkEnvironmentVariables } from '@/utils/debugUtils';
import { useApp } from '@/contexts/AppContext';

function ClientContent({ children }: { children: ReactNode }) {
  const { dispatch } = useApp();

  useEffect(() => {
    // Check environment variables on component mount
    checkEnvironmentVariables(dispatch);
  }, [dispatch]);

  return <>{children}</>;
}

export function ClientProvider({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <ClientContent>{children}</ClientContent>
    </AppProvider>
  );
}