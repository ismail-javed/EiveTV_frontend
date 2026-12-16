export default function NewsImageCard({ image, variant }) {
  const isFeatured = variant === "featured";

  return (
    <div
      className={`group overflow-hidden rounded-lg border border-white/10 bg-[#10263D] ${
        isFeatured ? "mb-4" : "flex gap-3 p-2"
      }`}
    >
      <div
        className={`overflow-hidden ${
          isFeatured ? "aspect-video w-full" : "h-20 w-28 shrink-0"
        }`}
      >
        <img
          src={image.image}
          alt={image.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div
        className={isFeatured ? "p-3" : "flex min-w-0 flex-col justify-center"}
      >
        <h4 className="text-sm font-semibold text-white line-clamp-2">
          {image.title}
        </h4>

        {image.description && (
          <p className="mt-1 text-xs text-gray-400 line-clamp-2">
            {image.description}
          </p>
        )}
      </div>
    </div>
  );
}
