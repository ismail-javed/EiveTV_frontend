import { useState } from "react";
import { Play, Clock, ArrowRight } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "Desert Endurance Championship Highlights",
    description:
      "Watch the best moments from the latest endurance championship.",
    duration: "08:45",
    thumbnail:
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=700",
    videoId: "ScMzIvxBSi4",
  },
  {
    id: 2,
    title: "International Show Jumping Competition",
    description: "Top riders compete in an exciting show jumping event.",
    duration: "12:30",
    thumbnail:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA4-VC2rRVTE15p0IFZqoXO0988yJVkh4HWYXC5fZd3g&s=10",
    videoId: "C8SHqoYr22k",
  },
  {
    id: 3,
    title: "Behind the Scenes – Equestrian Life",
    description: "A closer look at the riders, horses and teams.",
    duration: "06:20",
    thumbnail:
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=700",
    videoId: "ScMzIvxBSi4",
  },
  {
    id: 4,
    title: "Arabian Horse Championship",
    description: "Discover the beauty and performance of Arabian horses.",
    duration: "10:15",
    thumbnail:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA4-VC2rRVTE15p0IFZqoXO0988yJVkh4HWYXC5fZd3g&s=10",
    videoId: "C8SHqoYr22k",
  },
  {
    id: 5,
    title: "Rider Interviews and Stories",
    description: "Meet the athletes behind the competitions.",
    duration: "05:40",
    thumbnail:
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=700",
    videoId: "ScMzIvxBSi4",
  },
  {
    id: 6,
    title: "Endurance Racing – Best Moments",
    description: "Relive the most exciting moments from the race.",
    duration: "09:1",
    thumbnail:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfBYmldVevK9c0BjcetcOgYC4XWN1lDGt60v2O_wYdMw&s=10",
    videoId: "C8SHqoYr22k",
  },
  {
    id: 7,
    title: "Equestrian Sports Weekly",
    description: "Latest updates and highlights from equestrian sports.",
    duration: "07:25",
    thumbnail:
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=700",
    videoId: "ScMzIvxBSi4",
  },
];

export default function EIEVTV() {
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#061629] px-4 py-8 text-white sm:px-8 sm:py-12 lg:px-16 lg:py-16">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_10%,rgba(35,105,174,0.22),transparent_42%)]" />

        <img
          src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1000"
          alt=""
          className="absolute right-[12%] top-0 h-[300px] w-[420px] object-cover opacity-[0.08] mix-blend-screen"
        />

        <div className="absolute right-0 top-0 h-full w-[22%] -skew-x-12 bg-gradient-to-b from-[#12549a]/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#2879bd]/60 pb-5 sm:mb-8">
          <div>
            <h2 className="border-l-4 border-[#FF0000] pl-3 text-3xl font-black italic tracking-tight sm:text-6xl lg:text-7xl">
              EIEV TV
            </h2>
          </div>

          <button
            type="button"
            className="group mb-1 flex shrink-0 items-center gap-2 text-sm font-bold text-white transition hover:text-[#45a9ff] sm:text-base"
          >
            All Videos
            <ArrowRight
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Playlist */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-thin text-slate-400">
                Video Playlist
              </h3>
            </div>

            <div className="max-h-[570px] space-y-2.5 overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {videos.map((video) => {
                const isSelected = selectedVideo.id === video.id;

                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setSelectedVideo(video)}
                    aria-pressed={isSelected}
                    className={`flex w-full gap-3 rounded-lg border p-2 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-red-500 bg-red-600/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                        : "border-transparent bg-[#091c30]/90 hover:border-red-500 hover:bg-red-600/20"
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative h-[90px] w-[135px] shrink-0 overflow-hidden rounded-md bg-[#102940] sm:h-[100px] sm:w-[155px]">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/60">
                          <Play size={15} fill="white" />
                        </span>
                      </div>

                      <span className="absolute bottom-1.5 right-1.5 rounded bg-black/85 px-1.5 py-1 text-[10px] font-bold text-white">
                        {video.duration}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex min-w-0 flex-1 flex-col justify-center py-1">
                      <h4 className="line-clamp-2 text-sm font-bold leading-5 text-white">
                        {video.title}
                      </h4>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-[17px] text-slate-300">
                        {video.description}
                      </p>

                      {isSelected && (
                        <span className="mt-2 text-[10px] font-extrabold uppercase tracking-wider text-red-400">
                          Now Playing
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main video */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#2699f5]" />

              <span className="text-sm font-extrabold uppercase tracking-wider text-[#35a5ff]">
                Now Playing
              </span>
            </div>

            {/* Video player */}
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-black shadow-2xl">
              <iframe
                key={selectedVideo.id}
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            {/* Video information */}
            <div className="px-1 pt-5">
              <div className="mb-3 flex flex-wrap items-center gap-4">
                <span className="rounded-full border border-[#168ce0] bg-[#0b3456] px-3 py-1 text-xs font-extrabold text-[#35a5ff]">
                  EIEV TV ORIGINAL
                </span>

                <span className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <Clock size={16} />
                  {selectedVideo.duration}
                </span>
              </div>

              <h3 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {selectedVideo.title}
              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
                {selectedVideo.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
