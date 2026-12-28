import type { Metadata } from 'next';
import { business } from '../lib/business';
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/700.css";
import './globals.css';
import './olympia-cms.css';
import { OlympiaSettings } from '../components/olympia/data';

export const metadata: Metadata = {
  title: 'Packers and Movers in Delhi NCR | Olympia Relocare',
  description: business.description,
  openGraph: { title: business.name, description: business.description, type: 'website' },
};

export default function Layout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en-IN"><body><OlympiaSettings>{children}</OlympiaSettings></body></html>;
}
