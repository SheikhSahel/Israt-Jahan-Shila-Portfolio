"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { useSite } from "@/components/site-provider";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, theme, toggleTheme } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const copy = siteContent[locale];

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link href="/" className="brand-mark" onClick={() => setMenuOpen(false)} aria-label={copy.brand}>
          <span className="brand-monogram">I<span>·</span>S</span>
          <span className="brand-name">{copy.brand}</span>
        </Link>
        <nav id="primary-navigation" className={`nav-links${menuOpen ? " nav-links--open" : ""}`} aria-label={copy.ui.navigationLabel}>
          {copy.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="language-toggle"
            onClick={() => setLocale(locale === "bn" ? "en" : "bn")}
            aria-label={locale === "bn" ? copy.ui.switchToEnglish : copy.ui.switchToBangla}
          >
            <span className={locale === "bn" ? "is-current" : ""}>বাংলা</span>
            <span className="language-divider">|</span>
            <span className={locale === "en" ? "is-current" : ""}>EN</span>
          </button>
          <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? copy.ui.switchToLight : copy.ui.switchToDark}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            ref={menuToggleRef}
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? copy.ui.closeMenu : copy.ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SkipLink() {
  const { locale } = useSite();
  return <a className="skip-link" href="#main-content">{siteContent[locale].ui.skipToContent}</a>;
}

export function Footer() {
  const { locale } = useSite();
  const copy = siteContent[locale];
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-brand">{copy.brand}<span className="gold-dot">.</span></Link>
        <p>{copy.footer}</p>
        <span className="footer-location">{copy.ui.location}</span>
        <a className="back-top" href="#top" aria-label={copy.ui.backToTop}><ArrowUpRight size={16} /></a>
      </div>
    </footer>
  );
}
