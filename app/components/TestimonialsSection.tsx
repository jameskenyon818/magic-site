import { ContactJames } from './BookingInquiry';
import { customerTestimonials, customerReviewsUrl } from '@/lib/google-testimonials';

export default function TestimonialsSection({ showBookingLink = true }: { showBookingLink?: boolean }) {
  return (
    <section className="w-full bg-black py-12 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">What clients and guests say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12">
          {customerTestimonials.map(({ name, quote }) => (
            <figure key={name} className="flex flex-col bg-[#181818] rounded-2xl p-6 shadow-lg">
              <span role="img" aria-label="5 out of 5 stars" className="text-yellow-400 text-xl tracking-wider mb-3">★★★★★</span>
              <blockquote className="text-gray-300 text-base mb-4">&ldquo;{quote}&rdquo;</blockquote>
              <figcaption className="mt-auto">
                <div className="font-bold text-white">{name}</div>
                <div className="text-gray-400 text-sm">Google review</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <a href={customerReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center font-semibold text-white underline underline-offset-4 hover:text-gray-300">Read all Google reviews</a>
        {showBookingLink && (
          <div>
            <ContactJames className="inline-block text-white font-semibold px-6 py-3 rounded-md transition-colors shadow-lg border border-white/30 hover:border-white/50 text-lg mt-4 sm:mt-6" />
          </div>
        )}
      </div>
    </section>
  );
}
