'use client';

import { RootProvider } from 'fumadocs-ui/provider/next';
import CustomSearchDialog from '@/components/search-dialog';

export default function RootProviderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <RootProvider
      search={{
        SearchDialog: CustomSearchDialog,
      }}
    >
      {children}
    </RootProvider>
  );
}
