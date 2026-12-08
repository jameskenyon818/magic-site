const destination = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_DESTINATION ?? '';
export const googleAdsId = destination.match(/^(AW-\d+)\/[A-Za-z0-9_-]+$/)?.[1];

export function recordBookingLead() {
  if (!googleAdsId) return;

  const { gtag } = window as Window & {
    gtag?: (command: 'event', event: 'conversion', params: { send_to: string }) => void;
  };
  gtag?.('event', 'conversion', { send_to: destination });
}
