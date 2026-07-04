"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  solid?: boolean;
}

export default function Navbar({ solid = false }: NavbarProps) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const forceSolid = solid || !isHomePage;
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const onChange = () => setIsMobile(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (forceSolid) {
      setIsHeroInView(false);
      return;
    }

    const updateHeroVisibility = () => {
      const heroSection = document.getElementById("home");
      if (!heroSection) {
        setIsHeroInView(window.scrollY <= 20);
        return;
      }

      const rect = heroSection.getBoundingClientRect();
      const navOffset = isMobile ? 0 : 80;
      const heroVisible = rect.bottom > navOffset && rect.top < window.innerHeight;
      setIsHeroInView(heroVisible);
    };

    updateHeroVisibility();
    window.addEventListener("scroll", updateHeroVisibility, { passive: true });
    window.addEventListener("resize", updateHeroVisibility);
    return () => {
      window.removeEventListener("scroll", updateHeroVisibility);
      window.removeEventListener("resize", updateHeroVisibility);
    };
  }, [forceSolid, pathname, isMobile]);

  useEffect(() => {
    const controlNavbar = () => {
      if (forceSolid) {
        setIsVisible(true);
        return;
      }

      const currentScrollY = window.scrollY;

      if (isMobile) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 20) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollYRef.current) {
        setIsVisible(false);
        setIsMenuOpen(false);
      } else {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", controlNavbar, { passive: true });
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [forceSolid, isMobile]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element) || !target.closest("#mainNav")) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMenuOpen]);

  const desktopTopics = [
    { label: "EAT", href: "/blog?category=Eat" },
    { label: "MOVE", href: "/blog?category=Move" },
    { label: "MIND", href: "/blog?category=Mind" },
    { label: "SLEEP", href: "/blog?category=Sleep" },
    { label: "REPRODUCE", href: "/blog?category=Reproduce" },
  ];

  const mobileTopics = [
    { label: "EAT", href: "/blog?category=Eat" },
    { label: "MOVE", href: "/blog?category=Move" },
    { label: "MIND", href: "/blog?category=Mind" },
    { label: "SLEEP", href: "/blog?category=Sleep" },
    { label: "REPRODUCE", href: "/blog?category=Reproduce" },
    { label: "SCIENCE", href: "/science/research-library" },
    { label: "KNOW YOUR INGREDIENTS", href: "/ingredients" },
  ];

  const useLightNav = forceSolid || isHovering || !isHeroInView || isMenuOpen;
  const bgColor = forceSolid
    ? "bg-white"
    : useLightNav
    ? "bg-white/98"
    : "bg-transparent";
  const textColor = useLightNav ? "text-[#1a3c1e]" : "text-white";

  return (
    <>
      <nav
        id="mainNav"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`${
          isMobile
            ? forceSolid
              ? "relative"
              : "absolute top-0 left-0 right-0"
            : "fixed top-0 left-0 right-0"
        } z-[200] transition-all duration-[350ms] ${
          useLightNav ? "backdrop-blur-lg" : ""
        } ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        } ${bgColor}`}
      >
        {/* Main row: 3-column grid for perfect centering */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 py-4 gap-4">

          {/* LEFT: Hamburger + Nav Links */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobileNavMenu"
              className={`relative flex items-center justify-center w-10 h-10 rounded-lg transition-all shrink-0 ${
                useLightNav
                  ? "border border-[#1a3c1e]/50"
                  : "border border-white/50 bg-white/10"
              }`}
            >
              <span className="flex flex-col gap-[5px]">
                <span className={`block w-4 h-[1.5px] rounded transition-all origin-center ${useLightNav ? "bg-[#1a3c1e]" : "bg-white"} ${isMenuOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
                <span className={`block w-4 h-[1.5px] rounded transition-all ${useLightNav ? "bg-[#1a3c1e]" : "bg-white"} ${isMenuOpen ? "opacity-0 scale-x-0" : ""}`} />
                <span className={`block w-4 h-[1.5px] rounded transition-all origin-center ${useLightNav ? "bg-[#1a3c1e]" : "bg-white"} ${isMenuOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
              </span>
            </button>

            {/* Desktop Nav Links */}
            {!isMobile && desktopTopics.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[13px] font-semibold px-3 py-1.5 tracking-wide transition-opacity hover:opacity-70 ${textColor}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CENTER: Logo — perfectly centered via grid */}
          <Link
            href="/"
            className={`text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase no-underline whitespace-nowrap transition-opacity hover:opacity-80 ${textColor}`}
            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
          >
            NIROGYN
          </Link>

          {/* RIGHT: Search + Ask Niro */}
          <div className="flex items-center gap-2 sm:gap-3 justify-end">
            {!isMobile && (
              <>
                <form
                  action="/blog"
                  method="get"
                  className={`relative flex items-center h-10 w-56 rounded-full overflow-hidden transition-all ${
                    useLightNav
                      ? "border border-black/15 bg-white"
                      : "border border-white/30 bg-white/10"
                  }`}
                >
                  <input
                    type="search"
                    name="q"
                    placeholder="Search Articles"
                    aria-label="Search"
                    className={`flex-1 h-full bg-transparent outline-none pl-4 pr-8 text-sm ${
                      useLightNav ? "text-[#1a3c1e] placeholder:text-black/40" : "text-white placeholder:text-white/50"
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className={`absolute right-3 text-lg cursor-pointer ${
                      useLightNav ? "text-[#1a3c1e]/60" : "text-white/70"
                    }`}
                  >
                    ⌕
                  </button>
                </form>

                <Link
                  href="/ask"
                  className="inline-flex items-center justify-center h-10 rounded-full px-5 text-sm font-bold tracking-wide no-underline whitespace-nowrap text-white bg-[#2d7c38] hover:bg-[#245c2f] transition-colors"
                >
                  ✦ Ask Niro
                </Link>
              </>
            )}

          </div>
        </div>

        {/* Mobile search row */}
        {isMobile && (
          <div className="px-4 pb-3 flex items-center gap-2">
            <form
              action="/blog"
              method="get"
              className={`relative flex-1 flex items-center h-10 rounded-full overflow-hidden ${
                useLightNav ? "border border-black/15 bg-white" : "border border-white/30 bg-white/10"
              }`}
            >
              <input
                type="search"
                name="q"
                placeholder="Search Articles"
                aria-label="Search"
                className={`flex-1 h-full bg-transparent outline-none pl-4 pr-8 text-sm ${
                  useLightNav ? "text-[#1a3c1e] placeholder:text-black/40" : "text-white placeholder:text-white/50"
                }`}
              />
              <button type="submit" aria-label="Search" className={`absolute right-3 text-lg cursor-pointer ${useLightNav ? "text-[#1a3c1e]/60" : "text-white/70"}`}>⌕</button>
            </form>
            <Link
              href="/ask"
              className="inline-flex items-center justify-center h-10 rounded-full px-4 text-xs font-bold no-underline whitespace-nowrap text-white bg-[#2d7c38]"
            >
              ✦ Ask
            </Link>
          </div>
        )}
      </nav>

      {/* Dropdown menu — outside nav so it's not clipped */}
      {isMenuOpen && (
        <div
          id="mobileNavMenu"
          className="fixed top-[72px] left-4 z-[300] w-64 bg-white rounded-xl border border-black/8 shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-black/35 border-b border-black/6">
            Topics
          </div>
          {mobileTopics.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-sm text-[#1a3c1e] border-b border-black/4 hover:bg-[#f5f5f0] transition-colors"
            >
              {item.label}
              <span className="text-black/30 text-xs">→</span>
            </Link>
          ))}
        </div>
      )}

      {solid && !isMobile && <div className="h-20 sm:h-24" />}
    </>
  );
}
