import { ContactJames } from './BookingInquiry';

export default function QuoteForm({ city }: { city: string }) {
  return (
    <section className="bg-black px-4 py-10 text-center">
      <ContactJames city={city} />
    </section>
  );
}
