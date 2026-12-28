import type { Metadata } from 'next';
import { Suspense } from 'react';
import { QuotePage } from '../../components/olympia/Forms';

export const metadata: Metadata = { title: 'Contact | Olympia Relocare' };

export default function Page() {
  return <Suspense fallback={<main className="wrap oc-section"><p role="status">Loading…</p></main>}><QuotePage contact /></Suspense>;
}
