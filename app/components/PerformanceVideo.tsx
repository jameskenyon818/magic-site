import { ClientLogoSection } from './ClientLogos';
import SilentLoopVideo from './SilentLoopVideo';

type Props = {
  mode?: 'on-demand' | 'autoplay' | 'featured';
  showBookingLink?: boolean;
  showClientSection?: boolean;
};

export default function PerformanceVideo({ mode = 'on-demand', showBookingLink = false, showClientSection = true }: Props) {
  const onDemand = mode === 'on-demand';
  const featured = mode === 'featured';

  return (
    <>
      <section
        id="performance-video"
        aria-label="Performance video"
        className={onDemand ? 'px-4 pt-10 pb-2 sm:pt-14' : 'px-4 pt-16 pb-2'}
      >
        <div className={onDemand ? 'mx-auto max-w-4xl' : 'mx-auto max-w-6xl'}>
          {onDemand && (
            <h2 className="mb-5 text-center text-2xl font-bold text-white sm:text-3xl">Watch James perform</h2>
          )}
          <SilentLoopVideo
            poster={onDemand ? '/images/homepage-hero.webp' : undefined}
            className={`block w-full rounded-lg ${onDemand ? 'aspect-video bg-black object-contain shadow-lg' : featured ? 'min-h-[300px] object-cover shadow-lg' : ''}`}
          />
        </div>
      </section>
      {showClientSection && <ClientLogoSection showBookingLink={showBookingLink} />}
    </>
  );
}
