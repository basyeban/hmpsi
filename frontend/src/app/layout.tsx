import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HMPSI Digital - Sistem Manajemen Organisasi Himpunan Mahasiswa Sistem Informasi',
  description:
    'Sistem manajemen organisasi terpadu yang mengintegrasikan website publik, administrasi, program kerja, presensi, dokumentasi, dan keuangan HMPSI lintas periode.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-soft text-brand-slate antialiased">
        {children}
      </body>
    </html>
  );
}
