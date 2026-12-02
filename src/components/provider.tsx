'use client';
import SearchDialog from '@/components/search';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider
      search={{ SearchDialog }}
      // Light by default, like coaade.com. Dark is still available from the theme switch.
      theme={{ defaultTheme: 'light', enableSystem: false }}
    >
      {children}
    </RootProvider>
  );
}
