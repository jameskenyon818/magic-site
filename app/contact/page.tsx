import PerformanceVideo from '@/app/components/PerformanceVideo';
import type { Metadata } from 'next';
import Navigation from '@/app/components/Navigation';
import BottomContactSection from '@/app/components/BottomContactSection';
import { OpenInquiryOnArrival } from '@/app/components/BookingInquiry';

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.jameskenyonmagic.com/contact' },
  title: 'Contact James Kenyon | Request a Magic Entertainment Quote',
  description: 'Contact James Kenyon to check availability and request a quote for corporate magic, trade shows, or private events.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black pt-16 text-white">
      <Navigation />
      <h1 className="sr-only">Contact James Kenyon</h1>
      <OpenInquiryOnArrival />
      <BottomContactSection />
      <PerformanceVideo />
    </main>
  );
}
