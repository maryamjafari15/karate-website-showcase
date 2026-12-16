
"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import styles from "./site-header.module.css";
import Link from "next/link";
import {  ArrowUpLeft } from "lucide-react";

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${
        isScrolled ? styles.scrolled : ""
      }`}
    >
      <div className={styles.container}>
        {/* Logo */}
        <Link
          href="/"
          
          
          className={styles.logo}
          aria-label="باشگاه کاراته - صفحه اصلی"
          onClick={closeMenu}
        >
          <span className={styles.logoMark}>K</span>
          <span className={styles.logoText}>
            کاراته
            <small>باشگاه تخصصی</small>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav} aria-label="منوی اصلی">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Register */}
        <Link href="/registration" className={styles.registerButton}>
          <span>ثبت‌نام در باشگاه</span>
         <span className={styles.buttonArrow} aria-hidden="true">
  <ArrowUpLeft size={18} strokeWidth={1.8} />
</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span className={isMenuOpen ? styles.lineOpen1 : ""} />
          <span className={isMenuOpen ? styles.lineOpen2 : ""} />
          <span className={isMenuOpen ? styles.lineOpen3 : ""} />
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        className={`${styles.mobileNav} ${
          isMenuOpen ? styles.mobileNavOpen : ""
        }`}
        aria-label="منوی موبایل"
        inert={!isMenuOpen}
      >
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={styles.mobileNavLink}
            onClick={closeMenu}
            tabIndex={isMenuOpen ? 0 : -1}
          >
            {item.title}
          </a>
        ))}

        <a
          href="#contact"
          className={styles.mobileRegister}
          onClick={closeMenu}
          tabIndex={isMenuOpen ? 0 : -1}
        >
          ثبت‌نام در باشگاه
        </a>
      </nav>
    </header>
  );
}

