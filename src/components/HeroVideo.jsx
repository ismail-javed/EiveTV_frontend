
import { useState } from "react";
import LiveVideoPlayer from "./videos/LiveVideoPlayer";
import ChannelFeed from "./videos/ChannelFeed";
import NewsSidebar from "./videos/NewsSidebar";
import { channels } from "../data/channels";

export default function HeroVideo() {
  const [activeChannel, setActiveChannel] = useState(channels[0]);

  return (
    <section className="bg-[#071525] px-4 py-8 text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="max-w-[1400px] mx-auto">

        

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          {/* LEFT: LIVE VIDEO PLAYER */}
          <div className="lg:col-span-8 min-w-0">
            <LiveVideoPlayer channel={activeChannel} />

            <ChannelFeed
              channels={channels}
              activeChannel={activeChannel}
              onSelect={setActiveChannel}
            />
          </div>

          {/* RIGHT: NEWS VIDEOS */}
          <div className="lg:col-span-4 min-w-0">
            <NewsSidebar />
          </div>

        </div>
      </div>
    </section>
  );
}
