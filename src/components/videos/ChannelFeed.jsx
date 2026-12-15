
export default function ChannelFeed({ channels, activeChannel, onSelect }) {
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-bold text-lg">Live Channels</h3>
        <span className="text-xs text-[#AAB6C4]">
          {channels.length} Available Feeds
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {channels.map((channel) => {
          const active = activeChannel.id === channel.id;

          return (
            <button
              key={channel.id}
              onClick={() => onSelect(channel)}
              className={`rounded-lg border p-3 text-center transition ${
                active
                  ? "bg-[#2D66A8]/20 border-[#4386CC]"
                  : "bg-[#10263D] border-white/10 hover:border-[#4386CC]"
              }`}
            >
              {/* Channel Logo */}
              <div className="h-16 flex items-center justify-center mb-3">
                {channel.logo ? (
                  <img
                    src={channel.logo}
                    alt={`${channel.name} logo`}
                    className="max-h-14 max-w-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-[#AAB6C4]">
                    Channel Logo
                  </span>
                )}
              </div>

              {/* Channel Status */}
              <div className="flex items-center justify-center gap-2 mb-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    active ? "bg-[#4386CC]" : "bg-gray-500"
                  }`}
                />
                <span className="text-[10px] text-[#AAB6C4]">
                  {channel.status}
                </span>
              </div>

              {/* Channel Name */}
              <p className="text-white text-xs font-bold">
                {channel.name}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
