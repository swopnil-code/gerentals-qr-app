import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'GE Rentals — QR', description: 'QR equipment pages' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
