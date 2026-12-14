import './globals.css';
import Cursor from '../components/Cursor';

export const metadata = {
  title: 'RYQ | Ryque Valen Doromal, BSIT Student & Aspiring Software Developer',
  description: 'Portfolio of Ryque Valen Doromal (RYQ), a BSIT student building web, mobile, database and Arduino projects.',
  openGraph: { title: 'RYQ | Aspiring Software Developer', description: 'Exploring technology, building solutions, and turning ideas into meaningful digital experiences.' },
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', colorScheme: 'dark', themeColor: '#121316' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
