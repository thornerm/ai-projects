import type { ReactNode } from 'react';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const siteName = 'Micah Thorner';
const siteDescription = 'Legal professional portfolio showcasing litigation strategy, contract analysis, compliance programs, and client advocacy.';

export const metadata = {
  title: 'Example Website',
  description: 'Provide the links to the highlighted projects so that when a user clicks o it, they can view the actual project

REQUIRE',
  openGraph: {
    title: 'Example Website',
    description: 'Provide the links to the highlighted projects so that when a user clicks o it, they can view the actual project

REQUIRE',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Example Website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
        <link href='https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&display=swap' rel='stylesheet' />
        <meta property='og:title' content='Micah Thorner' />
        <meta property='og:description' content='Legal professional portfolio showcasing litigation strategy, contract analysis, compliance programs, and client advocacy.' />
        <meta property='og:type' content='website' />
      </head>
      <body className='bg-background text-foreground antialiased min-h-screen'>
        <ThemeProvider attribute='class' defaultTheme='light' enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <div id='snapblock-badge' style={{ position: 'fixed', bottom: '16px', right: '16px', zIndex: 9999, background: '#ffffff', borderRadius: '8px', padding: '6px 12px', fontFamily: `-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif`, fontSize: '12px', color: '#333', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '6px' }}><img src='https://raw.githubusercontent.com/SnapBlock/SnapBlock-assets/main/snapblock-logo.png' alt='SnapBlock' style={{ width: '16px', height: '16px', objectFit: 'contain', flexShrink: 0 }} /> Built with <a href='https://snapblock.ai' target='_blank' rel='noopener' style={{ color: '#6366f1', fontWeight: 600, textDecoration: 'none' }}>SnapBlock</a></div>
      </body>
    </html>
  );
}
