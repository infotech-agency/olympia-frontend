import { Hero, Shell } from '../../components/olympia/ui';
import type { Metadata } from 'next';
import { RecentMoves } from '../../components/olympia/ContentPages';

export const metadata: Metadata = { title: 'Recent Moves | Olympia Relocare' };

export default function Page() {
  return <Shell><Hero title="Recent Moves" /><RecentMoves /></Shell>;
}
