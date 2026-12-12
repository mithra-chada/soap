import type { Metadata, Viewport } from 'next';
import { AppShell } from '../context/StoryRuntimeContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Saffronwood — Artisanal Cold-Process Indian Botanical Soaps',
  description:
    'Small-batch cold-process Indian botanical soaps poured at 38°C and cured for 42 days on cedarwood racks. Crafted with Kashmiri saffron, Lakadong turmeric, Multani Mitti, neem, loban resins, and Mysore sandalwood.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Saffronwood — Earth, Roots & Clays',
    description:
      'Small-batch cold-process Indian botanical soaps poured at 38°C and cured for 42 days on cedarwood racks.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#fbeee3',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
