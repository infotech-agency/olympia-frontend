import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArticleDetailPage } from '../../components/olympia/ContentPages';

export const metadata: Metadata = { title: 'Service Details | Olympia Relocare' };

export default function Page() {
  return <Suspense fallback={<main className="wrap oc-section"><p role="status">Loading…</p></main>}><ArticleDetailPage kind="services" /></Suspense>;
}
