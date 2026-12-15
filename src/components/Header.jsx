
import { Search, Menu, X, Languages, ChevronDown } from "lucide-react";
import { useState } from "react";
import  logos from "../assets/eiev-home-logos-icons/logos/logo-eievtv.png";

const navLinks = [
  "HOME",
  "ENDURANCE",
  "JUMPING",
  "FLAT RACING",
  "CAMEL RACING",
  "EQUINFC",
  "EQUIN.C",
  "EIVE.TV",
  "NEWS",
  "CONTACT",

];

function LanguageSelector({ selectedLanguage, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Select language"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-2 rounded-md border border-[#2D66A8]/30 px-3 py-2 text-sm text-gray-200 transition hover:border-[#4386CC] hover:text-white"
      >
        <Languages size={17} aria-hidden="true" />
        <span lang={selectedLanguage} dir={selectedLanguage === "ar" ? "rtl" : "ltr"}>
          {selectedLanguage === "ar" ? "العربية" : "English"}
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 min-w-36 overflow-hidden rounded-md border border-[#2D66A8]/40 bg-[#10263D] p-1 shadow-xl"
        >
          <button
            type="button"
            role="menuitem"
            lang="ar"
            dir="rtl"
            onClick={() => {
              onSelect("ar");
              setIsOpen(false);
            }}
            className={`w-full rounded px-3 py-2 text-right text-sm transition hover:bg-[#2D66A8]/30 ${
              selectedLanguage === "ar" ? "text-white" : "text-[#AAB6C4]"
            }`}
          >
            العربية
          </button>
          <button
            type="button"
            role="menuitem"
            lang="en"
            onClick={() => {
              onSelect("en");
              setIsOpen(false);
            }}
            className={`w-full rounded px-3 py-2 text-left text-sm transition hover:bg-[#2D66A8]/30 ${
              selectedLanguage === "en" ? "text-white" : "text-[#AAB6C4]"
            }`}
          >
            English
          </button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("ar");

  return (
    <header className="sticky top-0 z-50 border-b border-[#2D66A8]/30 bg-[#071525] text-white">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
        <div className="h-20 flex items-center justify-between gap-5 border-b border-[#2D66A8]/30">

          {/* Logo */}
            <a href="/" className="flex shrink-0 items-center py-3">
                <img
                    src={logos}
                    alt="EIEV.TV"
                    className="h-auto w-40 object-contain md:w-48 xl:w-40"
                />
            </a>

          {/* Desktop Navigation */}
          <nav className="hidden shrink-0 flex-nowrap items-center gap-3 xl:flex 2xl:gap-5">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="relative whitespace-nowrap py-2 text-xs font-semibold tracking-wider text-gray-300 transition-colors hover:text-[#4386CC] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#4386CC] after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden shrink-0 items-center gap-4 xl:flex">
            <button aria-label="Search">
              <Search size={19} />
            </button>

            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onSelect={setSelectedLanguage}
            />

            <button className="bg-red-600 hover:bg-red-700 px-5 py-3 text-xs font-bold tracking-wider transition">
             WATCH LIVE
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="xl:hidden pb-5 flex flex-col gap-4">
            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onSelect={setSelectedLanguage}
            />
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="relative w-fit py-1 text-sm font-semibold text-gray-300 transition-colors hover:text-[#4386CC] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#4386CC] after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {link}
              </a>
            ))}
            <button className="bg-red-600 px-5 py-3 text-xs font-bold w-full">
              WATCH LIVE
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
