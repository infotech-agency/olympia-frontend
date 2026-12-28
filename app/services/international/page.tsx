// import type { Metadata } from 'next';
// import { ServiceListing } from '../../../components/olympia/ContentPages';

// export const metadata: Metadata = { title: 'International Relocation | Olympia Relocare' };

// export default function Page() {
//   return <ServiceListing type="international" />;
// }

import type { Metadata } from 'next';
import RelocationPage from '../../../components/RelocationPage';


export const metadata: Metadata = {
  title: 'International Relocation Services | Olympia Relocare',
};

export default function Page() {
  return <RelocationPage type="international" />;
}