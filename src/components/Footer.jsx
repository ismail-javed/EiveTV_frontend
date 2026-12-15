
import React, { useState } from "react";
import  logos from "../assets/eiev-home-logos-icons/logos/logo-eievtv.png";

const footerLinks = [
  {
    title: "SPORT",
    links: [
      "Endurance",
      "Jumping",
      "Flat Racing",
      "Camel Racing",
      "EQUINFC",
    ],
  },
  {
    title: "WATCH",
    links: [
      "EIEV TV",
      "Riders Clips",
      "EQUIN.C",
      "News",
    ],
  },
  {
    title: "EIEV",
    links: [
      "Contact",
      "About EIEV",
      "Media Accreditation",
    ],
  },
];

const FooterLinkColumn = ({ title, links }) => (
  <div className="flex flex-col gap-5">
    <h3 className="text-xs font-bold tracking-[2px] text-white">
      {title}
    </h3>

    <ul className="flex flex-col gap-3">
      {links.map((link) => (
        <li key={link}>
          <a
            href="#"
            className="text-sm text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--brand-blue-light)]"
          >
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const RaceAlerts = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect your newsletter API here.
    console.log("Race alerts subscription:", email);

    setEmail("");
    alert("Thank you for subscribing!");
  };

  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-xs font-bold tracking-[2px] text-white">
        RACE ALERTS
      </h3>

      <p className="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
        Start lists, live links and results, the morning of every race.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-2 sm:flex-row"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-md border border-white/10 bg-[#071525] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[var(--brand-blue-light)]"
        />

        <button
          type="submit"
          className="rounded-md bg-[var(--brand-blue)] px-6 py-3 text-xs font-bold tracking-wide text-white transition-colors duration-300 hover:bg-[var(--brand-blue-light)]"
        >
          JOIN
        </button>
      </form>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#08182B] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-48 h-96 w-96 rounded-full bg-[var(--brand-blue)]/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-40 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-14">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Brand Column */}
          <div className="flex flex-col gap-5 lg:col-span-3">

            {/* Replace with your actual EIEV logo */}
            <a href="/" className="inline-flex w-fit items-center">
              <img
                src={logos}
                alt="EIEV TV"
                className="h-14 w-auto object-contain"
              />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              The digital home of equestrian sports — live racing,
              results and storytelling from the Emirates and beyond.
            </p>

          </div>

          {/* Navigation Columns */}
          {footerLinks.map((column) => (
            <div
              key={column.title}
              className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8"
            >
              <FooterLinkColumn
                title={column.title}
                links={column.links}
              />
            </div>
          ))}

          {/* Race Alerts */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
            <RaceAlerts />
          </div>

        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center lg:px-10">

          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} EIEV TV. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-muted)]">
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>

            <span className="text-white/20">|</span>

            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>

            <span className="text-white/20">|</span>

            <a href="#" className="transition-colors hover:text-white">
              Cookie Settings
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
