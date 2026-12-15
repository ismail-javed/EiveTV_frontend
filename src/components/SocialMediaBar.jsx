    import { useEffect, useState } from "react";

    import instagram from "../assets/eiev-home-logos-icons/icons/white/instagram.svg";
    import facebook from "../assets/eiev-home-logos-icons/icons/white/facebook.svg";
    import x from "../assets/eiev-home-logos-icons/icons/white/x.svg";
    import youtube from "../assets/eiev-home-logos-icons/icons/white/youtube.svg";
    import tiktok from "../assets/eiev-home-logos-icons/icons/white/tiktok.svg";

    const socialLinks = [
    { name: "Instagram", icon: instagram, url: "#" },
    { name: "Facebook", icon: facebook, url: "#" },
    { name: "X", icon: x, url: "#" },
    { name: "YouTube", icon: youtube, url: "#" },
    { name: "TikTok", icon: tiktok, url: "#" },
    { name: "LinkedIn", icon: null, url: "#" },
    ];

    export default function SocialMediaBar() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
        setVisible(window.scrollY <= 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
        className={`overflow-hidden bg-[#0B1D30] border-b border-white/10 transition-all duration-300 ${
            visible ? "max-h-16 opacity-100" : "max-h-0 opacity-0"
        }`}
        >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 min-h-12 flex items-center justify-between gap-4">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-[#C2C3C7]">
            THE DIGITAL HOME OF EQUESTRIAN SPORTS
            </p>

            <div className="flex items-center gap-3 sm:gap-5">
            {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                    <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    className="transition hover:opacity-70"
                    >
                    {typeof Icon === "string" ? (
                        <img
                        src={Icon}
                        alt=""
                        className="h-4 w-4 object-contain sm:h-5 sm:w-5"
                        />
                    ) : (
                        <span className="text-xs font-bold" aria-hidden="true">
                        in
                        </span>
                    )}
                    </a>
                );
            })}
            </div>
        </div>
        </div>
    );
    }