export const PERFORMANCE_VIDEO_SRC = '/videos/websitie%20-%20Made%20with%20Clipchamp.mp4';

type Props = { mode?: 'on-demand' | 'autoplay' | 'featured' };

export default function PerformanceVideo({ mode = 'on-demand' }: Props) {
  const onDemand = mode === 'on-demand';
  const featured = mode === 'featured';

  return (
    <section
      id="performance-video"
      aria-label="Performance video"
      className={onDemand ? 'py-10 px-4 sm:py-14' : 'py-16 px-4'}
    >
      <div className={onDemand ? 'mx-auto max-w-4xl' : 'mx-auto max-w-6xl'}>
        {onDemand && (
          <h2 className="mb-5 text-center text-2xl font-bold text-white sm:text-3xl">Watch James perform</h2>
        )}
        <video
          autoPlay={!onDemand}
          loop={!onDemand}
          muted={!onDemand}
          playsInline
          controls={onDemand}
          preload={onDemand ? 'none' : featured ? 'auto' : undefined}
          poster={onDemand ? '/images/hero.webp' : undefined}
          className={`block w-full rounded-lg ${onDemand ? 'aspect-video bg-black object-contain shadow-lg' : featured ? 'min-h-[300px] object-cover shadow-lg' : ''}`}
        >
          <source src={PERFORMANCE_VIDEO_SRC} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
