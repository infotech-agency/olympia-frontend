import type { Metadata } from 'next';
import { FaqPage } from '../../components/olympia/ContentPages';

export const metadata: Metadata = { title: 'FAQs | Olympia Relocare' };

export default function Page() {
  return <FaqPage />;
}
