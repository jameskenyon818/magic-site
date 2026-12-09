'use client';

const VIDEO_SRC = '/videos/websitie%20-%20Made%20with%20Clipchamp.mp4';

type Props = {
  className: string;
  poster?: string;
};

export default function SilentLoopVideo({ className, poster }: Props) {
  return (
    <div className="relative h-full">
      <video
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        poster={poster}
        className={className}
        onVolumeChange={({ currentTarget }) => {
          if (!currentTarget.muted) currentTarget.muted = true;
        }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
