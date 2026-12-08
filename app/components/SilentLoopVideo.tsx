'use client';

import { useCallback, useRef, useState } from 'react';

const VIDEO_SRC = '/videos/websitie%20-%20Made%20with%20Clipchamp.mp4';

type Props = {
  className: string;
  poster?: string;
};

export default function SilentLoopVideo({ className, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const attachVideo = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    if (video) setIsPlaying(!video.paused);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.muted = true;
      void video.play().catch(() => setIsPlaying(!video.paused));
    } else {
      video.pause();
    }
  }

  return (
    <div className="relative h-full">
      <video
        ref={attachVideo}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        poster={poster}
        className={className}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onVolumeChange={({ currentTarget }) => {
          if (!currentTarget.muted) currentTarget.muted = true;
        }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <button
        type="button"
        onClick={togglePlayback}
        className="absolute right-3 bottom-3 rounded-md border border-white/50 bg-black/80 px-3 py-2 text-sm font-medium text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {isPlaying ? 'Pause video' : 'Play video'}
      </button>
    </div>
  );
}
