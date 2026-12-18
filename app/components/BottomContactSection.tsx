import Image from 'next/image';
import { ContactJames } from './BookingInquiry';

export default function BottomContactSection() {
  return (
    <section id="contact" className="relative isolate w-full overflow-hidden bg-black px-4 pb-12 pt-[max(40%,6rem)] sm:pb-20">
      <div className="absolute inset-x-0 top-0 aspect-[3/2]">
        <Image src="/images/img-5400.webp" alt="James Kenyon performing card magic for a group of guests" fill className="object-cover object-top" sizes="100vw" loading="lazy" />
      </div>
      <div className="relative mx-auto max-w-xl rounded-2xl border border-white/20 bg-neutral-950/95 p-6 text-center text-white sm:p-10">
        <h2 className="text-3xl font-bold sm:text-4xl">Check availability for your event</h2>
        <p className="mt-3 text-neutral-300">Tell me what you’re planning, and I’ll get back to you about your date.</p>
        <ContactJames className="mt-6 rounded-full bg-violet-200 px-6 py-3 font-semibold text-violet-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" />
        <a href="tel:+17372354182" className="mt-5 block text-sm text-neutral-300 underline underline-offset-4">737-235-4182</a>
      </div>
    </section>
  );
}
