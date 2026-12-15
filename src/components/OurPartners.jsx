
import React from "react";

// Automatically import all partner logos
const logoModules = import.meta.glob(
  "../assets/eiev-home-logos-icons/partner-logos/*.{png,jpg,jpeg,svg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Convert imported logos into an array
const allPartners = Object.entries(logoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, logo], index) => ({
    id: index + 1,
    name: path.split("/").pop().replace(/\.[^/.]+$/, ""),
    logo,
  }));

// First four featured logos
const featuredPartners = allPartners.slice(0, 4);

// Remaining logos
const otherPartners = allPartners.slice(4);

// Reusable logo component
const PartnerLogo = ({ partner }) => (
  <div className="flex h-20 items-center justify-center ">
    <img
      src={partner.logo}
      alt={partner.name}
      loading="lazy"
      className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-110"
    />
  </div>
);

const OurPartners = () => {
  return (
    <section className="w-full overflow-hidden">

      {/* Featured Partners */}
      <div className="bg-[#08090D] py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <h2 className="mb-5 text-left text-xl font-extrabold uppercase tracking-tight text-white sm:text-2xl">
            OUR PARTNERS
          </h2>

          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12 lg:gap-x-16">
            {featuredPartners.map((partner) => (
              <PartnerLogo key={partner.id} partner={partner} />
            ))}
          </div>

        </div>
      </div>

      {/* Remaining Partners */}
      <div className="bg-[#0D1523] py-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid grid-cols-3 items-center gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-6 lg:gap-x-8">
            {otherPartners.map((partner) => (
              <PartnerLogo key={partner.id} partner={partner} />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};

export default OurPartners;
