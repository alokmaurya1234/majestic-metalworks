
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import styles from "./cpHeader.module.scss";

const COMPANY_LOGO_SRC =
  "/images/branding/majestic-metalworks-since-1990-2.png";

const PHONE_NUMBER = "+919814426117";
const DISPLAY_PHONE_NUMBER = "+91 98144 26117";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

export default function CpHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  const handleNavigation = () => {
    setIsMenuOpen(false);
    scrollToTop();
  };

  useEffect(() => {
    if (window.location.hash) return;

    scrollToTop();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={styles.header}>
      <nav
        className={styles.navbar}
        aria-label="Main navigation"
      >
        <Link
          href="/"
          scroll={true}
          className={styles.brand}
          aria-label="Majestic Metal Works Home"
          onClick={handleNavigation}
        >
          <Image
            src={COMPANY_LOGO_SRC}
            alt="Majestic Metal Works Since 1990"
            width={320}
            height={107}
            priority
            className={styles.logo}
          />
        </Link>

        <div className={styles.desktopNavigation}>
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                scroll={true}
                onClick={handleNavigation}
                className={`${styles.navLink} ${
                  active ? styles.active : ""
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className={styles.actions}>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className={styles.phone}
            aria-label={`Call ${DISPLAY_PHONE_NUMBER}`}
          >
            <span aria-hidden="true">☎</span>
            <span>{DISPLAY_PHONE_NUMBER}</span>
          </a>

          <Link
            href="/contact"
            scroll={true}
            onClick={handleNavigation}
            className={styles.quoteButton}
          >
            Get a Quote
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <button
          type="button"
          className={`${styles.menuToggle} ${
            isMenuOpen ? styles.menuToggleOpen : ""
          }`}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={
            isMenuOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${
          isMenuOpen ? styles.mobileMenuOpen : ""
        }`}
        hidden={!isMenuOpen}
      >
        {navigation.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              scroll={true}
              onClick={handleNavigation}
              className={`${styles.mobileNavLink} ${
                active ? styles.mobileActive : ""
              }`}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
              <span aria-hidden="true">↗</span>
            </Link>
          );
        })}

        <a
          href={`tel:${PHONE_NUMBER}`}
          className={styles.mobilePhone}
        >
          ☎ {DISPLAY_PHONE_NUMBER}
        </a>

        <Link
          href="/contact"
          scroll={true}
          onClick={handleNavigation}
          className={styles.mobileQuoteButton}
        >
          Get a Quote
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
