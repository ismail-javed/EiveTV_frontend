import { useRef, useState } from "react";
import { Play, Pause, Volume2, Maximize } from "lucide-react";

function getYouTubeVideoId(value) {
  const match = value.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/i,
  );

  return match ? match[1] : value;
}

export default function LiveVideoPlayer({ channel }) {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const youtubeVideoId = channel.youtubeVideoId
    ? getYouTubeVideoId(channel.youtubeVideoId)
    : null;

  const togglePlayback = async () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      try {
        await videoRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error("Video playback failed:", error);
      }
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const handleFullscreen = () => {
    playerRef.current?.requestFullscreen?.();
  };

  return (
    <div className="bg-[#10263D] rounded-xl overflow-hidden border border-white/10 mb
    ">
      <div ref={playerRef} className="relative aspect-video bg-black">
        {youtubeVideoId ? (
          <iframe
            key={channel.id}
            src={`https://www.youtube.com/embed/${youtubeVideoId}?rel=0`}
            title={`${channel.name} live stream`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            <video
              ref={videoRef}
              key={channel.id}
              src={channel.videoUrl}
              className="h-full w-full object-contain"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              controls={false}
            />

            <button
              onClick={togglePlayback}
              aria-label={playing ? "Pause video" : "Play video"}
              className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full transition hover:scale-110 sm:h-16 sm:w-16"
            >
              {playing ? (
                <Pause fill="white" size={28} />
              ) : (
                <Play fill="white" size={28} />
              )}
            </button>
          </>
        )}

        <div className="absolute left-2 top-2 flex max-w-[calc(100%-1rem)] flex-wrap gap-2 sm:left-4 sm:top-4">
          <span className="rounded bg-gray-700 px-2 py-1 text-[10px] font-bold text-white sm:px-3 sm:py-1.5 sm:text-xs">
            {channel.status}
          </span>

          <span className="max-w-full truncate rounded bg-[#2D66A8] px-2 py-1 text-[10px] font-semibold text-white sm:px-3 sm:py-1.5 sm:text-xs">
            Watching: {channel.name}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4 sm:py-4">
        <div className="min-w-0">
          <p className="break-words text-xs font-bold text-white sm:text-sm">
            THE LIVE STREAM WILL APPEAR HERE
          </p>
          <p className="text-[#AAB6C4] text-xs mt-1">
            Select a channel below to watch.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 text-[#AAB6C4] sm:gap-4">
          <Volume2 size={18} />
          <button onClick={handleFullscreen} aria-label="Fullscreen">
            <Maximize size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
