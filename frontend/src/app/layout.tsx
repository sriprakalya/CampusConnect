import type { Metadata } from 'next';
import './globals.css';
import { CampusProvider } from '@/context/CampusContext';

export const metadata: Metadata = {
  title: 'CampusConnect — College Announcement Platform',
  description:
    'Clean, centralized college announcement portal for students and academic staff.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900">
        <CampusProvider>{children}</CampusProvider>
      </body>
    </html>
  );
}
