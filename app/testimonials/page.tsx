import { Hero, Shell } from '../../components/olympia/ui';
import type { Metadata } from 'next';
import { Reviews } from '../../components/olympia/ContentPages';

export const metadata: Metadata = { title: 'Testimonials | Olympia Relocare' };

export default function Page() {
  return <Shell><Hero title="Testimonials" /><Reviews /></Shell>;
}
