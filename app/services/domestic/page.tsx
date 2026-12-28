// import type { Metadata } from 'next';
// import { ServiceListing } from '../../../components/olympia/ContentPages';

// export const metadata: Metadata = { title: 'Domestic Relocation | Olympia Relocare' };

// export default function Page() {
//   return <ServiceListing type="domestic" />;
// }


import type { Metadata } from 'next';
import RelocationPage from '../../../components/RelocationPage';


export const metadata: Metadata = {
  title: 'Domestic Relocation Services | Olympia Relocare',
};

export default function Page() {
  return <RelocationPage type="domestic" />;
}