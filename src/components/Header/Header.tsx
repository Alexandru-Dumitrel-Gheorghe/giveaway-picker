// components/Header/Header.tsx
"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import styles from "./Header.module.css";

export default function Header({
  dict,
  locale,
}: {
  dict: any;
  locale: "ro" | "en" | "de";
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLangDropdownOpen(false);
      }

      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        isMenuOpen
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isLangDropdownOpen) setIsLangDropdownOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleLangDropdown = () => {
    setIsLangDropdownOpen(!isLangDropdownOpen);
  };

  const closeLangDropdown = () => {
    setIsLangDropdownOpen(false);
  };

  const getCurrentLanguageName = () => {
    switch (locale) {
      case "ro":
        return "RO";
      case "en":
        return "EN";
      case "de":
        return "DE";
      default:
        return "RO";
    }
  };

  const getLanguageFlag = () => {
    switch (locale) {
      case "ro":
        return "🇷🇴";
      case "en":
        return "🇬🇧";
      case "de":
        return "🇩🇪";
      default:
        return "🇷🇴";
    }
  };

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.row}>
          <Link href={`/${locale}`} className={styles.brand}>
            <div className={styles.logo}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C15.3019 3 18.1885 4.77814 19.7545 7.42906"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 3V7H17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 8L14 10L18 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className={styles.brandText}>
              {dict.brand || "RandomPicker"}
            </span>
          </Link>

          <button
            className={`${styles.menuButton} ${
              isMenuOpen ? styles.menuButtonOpen : ""
            }`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav
            className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}
            ref={menuRef}
          >
            <div className={styles.navLinks}>
              <a
                href="#features"
                onClick={closeMenu}
                className={styles.navLink}
              >
                {dict.nav_features || "Caracteristici"}
              </a>
              <a href="#how" onClick={closeMenu} className={styles.navLink}>
                {dict.nav_how || "Cum funcționează"}
              </a>
              <a href="#pricing" onClick={closeMenu} className={styles.navLink}>
                {dict.nav_pricing || "Prețuri"}
              </a>
              <a
                className={styles.ctaButton}
                href="#get-started"
                onClick={closeMenu}
              >
                {dict.nav_start || "Începe acum"}
              </a>
            </div>

            {/* Language selector dropdown */}
            <div className={styles.langSelector} ref={langDropdownRef}>
              <button
                className={styles.langButton}
                onClick={toggleLangDropdown}
                aria-expanded={isLangDropdownOpen}
                aria-haspopup="true"
              >
                <span className={styles.langFlag}>{getLanguageFlag()}</span>
                <span className={styles.langText}>
                  {getCurrentLanguageName()}
                </span>
                <svg
                  className={`${styles.langChevron} ${
                    isLangDropdownOpen ? styles.langChevronOpen : ""
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              <div
                className={`${styles.langDropdown} ${
                  isLangDropdownOpen ? styles.langDropdownOpen : ""
                }`}
              >
                <Link
                  href={`/ro`}
                  className={`${styles.langOption} ${
                    locale === "ro" ? styles.langActive : ""
                  }`}
                  onClick={closeLangDropdown}
                >
                  <span className={styles.langOptionFlag}>🇷🇴</span>
                  <span className={styles.langOptionText}>Română</span>
                </Link>
                <Link
                  href={`/en`}
                  className={`${styles.langOption} ${
                    locale === "en" ? styles.langActive : ""
                  }`}
                  onClick={closeLangDropdown}
                >
                  <span className={styles.langOptionFlag}>🇬🇧</span>
                  <span className={styles.langOptionText}>English</span>
                </Link>
                <Link
                  href={`/de`}
                  className={`${styles.langOption} ${
                    locale === "de" ? styles.langActive : ""
                  }`}
                  onClick={closeLangDropdown}
                >
                  <span className={styles.langOptionFlag}>🇩🇪</span>
                  <span className={styles.langOptionText}>Deutsch</span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
