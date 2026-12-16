import { newsImages } from "../../data/newsImages";
import NewsImageCard from "./NewsImageCard";

export default function NewsSidebar() {
  const featuredImage = newsImages.find((image) => image.featured);
  const otherImages = newsImages.filter((image) => !image.featured);

  return (
    <aside className="h-auto rounded-xl border border-white/10 bg-[#0B1D30] p-3 sm:p-4 lg:h-full">
      <h3 className="text-white text-lg font-bold mb-4">
        Welcome EIEV.TV News
      </h3>

      {featuredImage && (
        <NewsImageCard image={featuredImage} variant="featured" />
      )}

      <div className="mt-4 space-y-3 lg:max-h-[380px] lg:overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {otherImages.map((image) => (
          <NewsImageCard key={image.id} image={image} />
        ))}
      </div>
    </aside>
  );
}
