import CityMagicianQuotePage, { quoteMetadata } from '@/app/components/CityMagicianQuotePage';

export const metadata = quoteMetadata("San Antonio");

export default function Page() {
  return <CityMagicianQuotePage city="San Antonio" homeHref="/cities/san-antonio-magician" />;
}
