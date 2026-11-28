"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";
import Dialog from "@/components/ui/Dialog";
import { BookingButton } from "@/components/home/BookingBar";

const navigation = [
  { label: "Rooms & Suites", href: "/#rooms" },
  { label: "Offers", href: "/#offers" },
  { label: "Dining", href: "/#dine" },
  { label: "Events", href: "/#hotel-events" },
  { label: "Wellness", href: "/wellness" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Stories", href: "/stories" },
  { label: "About Us", href: "/#about" },
  { label: "Contact Us", href: "#contact" },
];

const icons = {
  Home: "m3 10 9-7 9 7v10h-6v-6H9v6H3z",
  Rooms: "M3 18v-7m18 7v-5a2 2 0 0 0-2-2H3m0 5h18M5 11V7h14v4M9 8v3m6-3v3",
  Book: "M5 5h14v15H5zM5 10h14M9 3v4m6-4v4m-6 8h6",
  Offers: "M4 4h8l8 8-8 8-8-8zM8 8h.01",
  Menu: "M4 7h16M4 12h16M4 17h16",
};

function NavIcon({ name }: { name: keyof typeof icons }) {
  return <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

const getHash = () => window.location.hash;
const serverHash = () => "";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeToHash, getHash, serverHash);
  const home = pathname === "/";
  const mobileLinks = [
    { name: "Home", href: "/", active: home && hash !== "#rooms" && hash !== "#offers" },
    { name: "Rooms", href: "/#rooms", active: home && hash === "#rooms" },
    { name: "Offers", href: "/#offers", active: home && hash === "#offers" },
  ] as const;

  function openMenu(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus({ preventScroll: true });
    setMenuOpen(true);
  }

  function mobileLink({ name, href, active }: (typeof mobileLinks)[number]) {
    return <a href={href} aria-current={active ? (name === "Home" ? "page" : "location") : undefined}><NavIcon name={name} />{name}</a>;
  }

  return (
    <>
      <header className="hotel-header">
        <div className="header-inner">
          <Link href="/" className="wordmark" aria-label="Fatima Hotel home">
            <Image
              src="/Fatima.png"
              alt=""
              width={6302}
              height={6766}
              sizes="(max-width: 767px) 56px, 67px"
              loading="eager"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.slice(0, 7).map(({ label, href }) => (
              <a className="nav-link" key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>
            ))}
          </nav>
          <BookingButton className="header-book hotel-button">Book your stay</BookingButton>
          <button type="button" className="hamburger icon-button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="fatima-menu" onClick={openMenu}>
            <span /><span />
          </button>
        </div>
      </header>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {mobileLink(mobileLinks[0])}
        {mobileLink(mobileLinks[1])}
        <BookingButton className="mobile-book"><NavIcon name="Book" />Book</BookingButton>
        {mobileLink(mobileLinks[2])}
        <button type="button" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="fatima-menu" onClick={openMenu}><NavIcon name="Menu" />Menu</button>
      </nav>
      <Dialog id="fatima-menu" title="Menu" open={menuOpen} onClose={() => setMenuOpen(false)} className="menu-dialog">
        <nav aria-label="Hotel navigation" className="drawer-nav">
          {navigation.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={pathname === href ? "page" : undefined}>{label}</a>
          ))}
        </nav>
      </Dialog>
    </>
  );
}
