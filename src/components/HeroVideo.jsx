import { useState } from "react";
import LiveVideoPlayer from "./videos/LiveVideoPlayer";
import ChannelFeed from "./videos/ChannelFeed";
import NewsSidebar from "./videos/NewsSidebar";
import { channels } from "../data/channels";

export default function HeroVideo() {
  const [activeChannel, setActiveChannel] = useState(channels[0]);

  return (
    <section className="bg-[#071525] px-4 py-8 text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <LiveVideoPlayer channel={activeChannel} />

            <ChannelFeed
              channels={channels}
              activeChannel={activeChannel}
              onSelect={setActiveChannel}
            />
          </div>

          <div className="min-w-0 lg:col-span-4">
            <NewsSidebar />
          </div>
        </div>
      </div>
    </section>
  );
}