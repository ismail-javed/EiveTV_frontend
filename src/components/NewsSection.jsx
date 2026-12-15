
const newsData = {
  featured: {
    id: 1,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4xpyItoVLWvMYTkhp5rcfYLFzg9mYNnsSReD03i09qL-n06BDncYQ7Cs&s=10",
    time: "3 days ago",
    caption:
      "Discover the latest developments and exciting updates from the world of equestrian sports.",
    description:
      "This is a brief overview of the latest news and insights from our world. Stay informed with the most recent developments and stories that matter to you. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },

  smallCards: [
    {
      id: 2,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfBYmldVevK9c0BjcetcOgYC4XWN1lDGt60v2O_wYdMw&s=10",
      time: "4 days ago",
      caption:
        "International racing events bring together leading riders.",
    },
    {
      id: 3,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK5wHHzz_sIYhfN0KMCDXHakGshKGjyWo6s-aRfswflg&s=10",
      time: "5 days ago",
      caption:
        "A closer look at the latest championship highlights.",
    },
  ],

  horizontalCards: [
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=700",
      time: "6 days ago",
      caption:
        "The latest updates from the equestrian community.",
    },
    {
      id: 5,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT90CKpmi43nZhRdoQ6bTJ29P1gzByP-NhQohsaAEv22A&s=10",
      time: "1 week ago",
      caption:
        "Celebrating excellence and dedication in horse sports.",
    },
    {
      id: 6,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQOnZRcA4y8vX5gvn7uAmks6BzOG-wYTH9nZsrXi1KQ&s=10",
      time: "2 weeks ago",
      caption:
        "Upcoming events and competitions to look forward to.",
    },
  ],
};

// NEWS LABEL AND TIMESTAMP
function NewsLabel({ time }) {
  return (
    <div className="flex items-center gap-3">
      <span className="rounded-sm bg-[var(--brand-blue)] px-3 py-1 text-[10px] font-bold tracking-wider text-white">
        NEWS
      </span>

      <span className="text-xs text-[var(--text-muted)]">
        {time}
      </span>
    </div>
  );
}

// LARGE FEATURED NEWS CARD

const FeaturedCard = ({ item }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-card)] transition-all duration-300 hover:border-[var(--brand-blue-light)]">

    {/* Image */}
    <div className="relative h-52 w-full shrink-0 overflow-hidden sm:h-80">
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>

    {/* Content Below Image */}
    <div className="flex flex-1 flex-col items-start gap-4 p-4 sm:p-7">
    <div className="flex items-center gap-3">
      <NewsLabel />

    
     

    
      

      {/* Time */}
      <span className="text-xs text-[var(--text-muted)]">
        {item.time}
      </span>

        {/* Caption */}

      </div>
       <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
        {item.caption} 
      </h2>

        {/* Description */}

      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
        {item.description} this is a brief overview of the latest news and insights from our world. Stay informed with the most recent developments and stories that matter to you.
      </p>

      {/* Buttons */}
      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        <button className="rounded-md bg-[var(--brand-blue)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-blue-light)]">
          Read More
        </button>

        <button className="rounded-md border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[var(--brand-blue-light)] hover:text-[var(--brand-blue-light)]">
          View All News
        </button>
      </div>

    </div>
  </article>
);



// SMALL NEWS CARD
function SmallCard({ item }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-card)]">

      {/* Image */}
      <div className="relative h-40 overflow-hidden sm:h-40 lg:h-44">

        <img
          src={item.image}
          alt={item.caption}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">

        <NewsLabel time={item.time} />

        <p className="mt-4 text-sm font-semibold leading-relaxed text-white transition-colors group-hover:text-[var(--brand-blue-light)]">
          {item.caption}
        </p>

      </div>
    </article>
  );
}

// HORIZONTAL NEWS CARD
function HorizontalCard({ item }) {
  return (
    <article className="group flex items-center gap-4 border-b border-white/10 py-4 last:border-0">

      {/* Image */}
      <div className="h-24 w-28 shrink-0 overflow-hidden rounded-md sm:h-28 sm:w-36">

        <img
          src={item.image}
          alt={item.caption}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-center">

        <NewsLabel time={item.time} />

        <p className="mt-2 text-sm font-semibold leading-relaxed text-white transition-colors group-hover:text-[var(--brand-blue-light)] sm:text-base">
          {item.caption}
        </p>

      </div>
    </article>
  );
}

// MAIN NEWS SECTION
export default function NewsSection() {
  return (
    <section className="w-full bg-[var(--bg-main)] px-4 py-10 text-[var(--text-main)] sm:px-8 sm:py-12 lg:px-16 lg:py-16">

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-10">

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            News
          </h2>

        </div>

        {/* REVERSED NEWS GRID */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">

          {/* LEFT SIDE - LARGE FEATURED CARD */}
          <div className="min-w-0">
            <FeaturedCard item={newsData.featured} />
          </div>

          {/* RIGHT SIDE */}
          <div className="flex min-w-0 flex-col gap-5">

            {/* TOP - TWO SMALL NEWS CARDS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {newsData.smallCards.map((item) => (
                <SmallCard
                  key={item.id}
                  item={item}
                />
              ))}

            </div>

            {/* BOTTOM - THREE HORIZONTAL NEWS CARDS */}
            <div className="flex flex-col rounded-lg border border-white/10 bg-[var(--bg-section)] px-4">

              {newsData.horizontalCards.map((item) => (
                <HorizontalCard
                  key={item.id}
                  item={item}
                />
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

