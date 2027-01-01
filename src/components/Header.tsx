"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, siteConfig, telLink } from "@/lib/site";
import { Icon } from "./Icons";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const phoneHref = telLink(siteConfig.phone2);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Yalçınkaya Nakliye & Taşımacılık ana sayfa">
          <img src="/media/logo.png" alt="Yalçınkaya Nakliye & Taşımacılık logosu" width={2240} height={1120} />
        </Link>

        <nav className="main-nav" aria-label="Ana menü">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span style={open ? { transform: "translateY(8px) rotate(45deg)" } : undefined} />
          <span style={open ? { opacity: 0 } : undefined} />
          <span style={open ? { transform: "translateY(-8px) rotate(-45deg)" } : undefined} />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobil menü">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
            >
              {item.label}
              <Icon name="arrow" size={22} />
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <Link href="/iletisim#teklif" className="btn btn-primary" tabIndex={open ? 0 : -1}>
            Taşıma Teklifi Al
          </Link>
          {phoneHref ? (
            <a href={phoneHref} className="btn btn-outline-light" tabIndex={open ? 0 : -1}>
              Hemen Ara · {siteConfig.phone2}
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
