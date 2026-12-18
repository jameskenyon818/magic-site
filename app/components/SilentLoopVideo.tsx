'use client';

import { useEffect, useRef, useState } from 'react';

const VIDEO_SRC = '/videos/performance-loop.mp4';
const DEFAULT_POSTER = '/images/performance-video-poster.webp';

type Props = {
  className?: string;
  poster?: string;
};

export default function SilentLoopVideo({ className, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '250px 0px' });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative h-full">
      <video
        ref={videoRef}
        src={nearViewport ? VIDEO_SRC : undefined}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload={nearViewport ? 'auto' : 'none'}
        poster={poster ?? DEFAULT_POSTER}
        style={{ aspectRatio: '16 / 9' }}
        className={className}
        onVolumeChange={({ currentTarget }) => {
          if (!currentTarget.muted) currentTarget.muted = true;
        }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
