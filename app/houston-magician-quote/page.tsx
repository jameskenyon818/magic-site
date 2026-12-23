import CityMagicianQuotePage, { quoteMetadata } from '@/app/components/CityMagicianQuotePage';

export const metadata = quoteMetadata("Houston");

export default function Page() {
  return <CityMagicianQuotePage city="Houston" homeHref="/cities/houston-magician" />;
}
