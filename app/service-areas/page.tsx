import type { Metadata } from 'next';
import { AreaPage } from '../../components/olympia/ContentPages';

export const metadata: Metadata = { title: 'Service Areas | Olympia Relocare' };

export default function Page() {
  return <AreaPage />;
}
