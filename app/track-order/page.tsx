import type { Metadata } from 'next';
import { TrackPage } from '../../components/olympia/Forms';

export const metadata: Metadata = { title: 'Track Your Order | Olympia Relocare' };

export default function Page() {
  return <TrackPage />;
}
