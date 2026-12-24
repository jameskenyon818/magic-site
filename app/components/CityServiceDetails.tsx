import Link from 'next/link';
import { CITY_SERVICES, type CityService } from '@/lib/cityServices';

const SERVICES: { id: string; label: string; href: string; field: 'closeUp' | 'stage' | 'tradeShow' }[] = [
  { id: 'close-up', label: 'Close-Up Magic', href: '/close-up', field: 'closeUp' },
  { id: 'stage-magic', label: 'Stage Show', href: '/stage-magic', field: 'stage' },
  { id: 'trade-show', label: 'Trade Show Magic', href: '/trade-show', field: 'tradeShow' },
];

function ServiceBlock({ id, label, href, service, cityName }: {
  id: string; label: string; href: string; service: CityService; cityName: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16 px-4 border-t border-gray-800">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm uppercase tracking-wider text-blue-400 mb-2 text-center">{label} in {cityName}</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center">{service.heading}</h2>
        <div className="space-y-6">
          {service.bullets.map((text) => (
            <p key={text.slice(0, 40)} className="text-lg text-gray-200">{text}</p>
          ))}
        </div>
        {service.faqs.length > 0 && (
          <div className="mt-10 space-y-3">
            <h3 className="text-xl font-semibold mb-4">{label} questions</h3>
            {service.faqs.map((faq) => (
              <details key={faq.q} className="group bg-gray-900 rounded-lg border border-gray-800 p-5">
                <summary className="cursor-pointer text-lg font-semibold text-white list-none flex justify-between gap-4">
                  {faq.q}
                  <span className="text-blue-400 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-gray-300">{faq.a}</p>
              </details>
            ))}
          </div>
        )}
        <p className="mt-8 text-center">
          <Link href={href} className="text-blue-400 hover:text-blue-300 underline">
            More about {label.toLowerCase()}
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function CityServiceDetails({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  const services = CITY_SERVICES[citySlug];
  if (!services) return null;
  return (
    <div className="w-full bg-black text-white">
      {SERVICES.map((s) => (
        <ServiceBlock key={s.id} id={s.id} label={s.label} href={s.href}
          service={services[s.field]} cityName={cityName} />
      ))}
    </div>
  );
}
