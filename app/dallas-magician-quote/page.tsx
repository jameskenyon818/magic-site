import CityMagicianQuotePage, { quoteMetadata } from '@/app/components/CityMagicianQuotePage';

export const metadata = quoteMetadata("Dallas");

export default function Page() {
  return <CityMagicianQuotePage city="Dallas" homeHref="/cities/dallas-magician" />;
}
