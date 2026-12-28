import type { Metadata } from 'next';
import { BlogIndex } from '../../components/olympia/ContentPages';

export const metadata: Metadata = { title: 'Moving Guides | Olympia Relocare' };

export default function Page() {
  return <BlogIndex />;
}
