import CityMagicianQuotePage, { quoteMetadata } from '@/app/components/CityMagicianQuotePage';

export const metadata = quoteMetadata("Austin");

export default function Page() {
  return <CityMagicianQuotePage city="Austin" homeHref="/" />;
}
