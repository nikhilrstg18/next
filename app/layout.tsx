import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import RootProviderWrapper from '@/components/root-provider-wrapper';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nikhilrstg18.github.io/next'),
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProviderWrapper>
          {children}
        </RootProviderWrapper>
      </body>
    </html>
  );
}
