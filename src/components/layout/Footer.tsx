import Image from "next/image";
import Link from "next/link";
import { BookingButton } from "@/components/home/BookingBar";

const primaryLinks = [
  { title: "Rooms & Suites", href: "/#rooms" },
  { title: "Dining", href: "/#dine" },
  { title: "Events", href: "/#hotel-events" },
  { title: "Wellness", href: "/wellness" },
  { title: "About us", href: "/#about" },
];

const secondaryLinks = [
  { title: "Experiences", href: "/#local-experiences" },
  { title: "Offers", href: "/#offers" },
  { title: "Stories", href: "/stories" },
  { title: "Contact us", href: "#contact" },
];

const socialLinks = [
  {
    title: "Instagram",
    href: "https://www.instagram.com/fatimahotelmusanze?dmpr=MWx2bTI2ODVreXhzcQ==",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.15" />
      </>
    ),
  },
  {
    title: "X",
    href: "https://x.com/fatimahotel1?s=11",
    icon: <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l8-9.2L2.7 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L8.3 4H6.5l11.3 16Z" />,
  },
  {
    title: "TikTok",
    href: "https://www.tiktok.com/@fatimahotelmusanze?_r=1&_t=ZS-9BmJtBtidla",
    icon: <path d="M16.6 2a5.5 5.5 0 0 0 5.1 5.1v3.4a8.9 8.9 0 0 1-5.1-1.6v7.3a6 6 0 1 1-6-6c.4 0 .7 0 1 .1v3.5a2.6 2.6 0 1 0 1.6 2.4V2h3.4Z" />,
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="hotel-footer">
      <a
        href="https://wa.me/250788332202"
        aria-label="Chat with Fatima Hotel on WhatsApp"
        className="whatsapp-badge grid size-14 place-items-center rounded-full border border-white/30 bg-[#167a45] text-white shadow-lg transition-colors hover:bg-[#126237]"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.7-1.5l-2.7.7.7-2.6A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.3-.2-1.6-.8-1.8-.9-.3-.1-.5-.1-.6.2l-.7.8c-.1.2-.3.2-.6.1a6.7 6.7 0 0 1-3.2-2.8c-.2-.3 0-.4.1-.5l.5-.6c.1-.2.2-.3.1-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3 .6.5-.1 1.5-.7 1.7-1.3.2-.6.2-1.1.1-1.2-.1-.2-.3-.2-.5-.3Z" />
        </svg>
      </a>
      <div className="footer-inner">
        <div data-reveal>
          <Link href="/" className="wordmark" aria-label="Fatima Hotel home">
            <Image src="/Fatima.png" alt="" width={6302} height={6766} sizes="82px" />
          </Link>
          <p className="footer-label">Hotel &amp; Hospitality</p>
          <nav aria-label="Social media" className="mt-4">
            <ul className="flex flex-wrap items-center gap-x-4 text-sm">
              {socialLinks.map(({ title, href, icon }) => (
                <li key={title}>
                  <a href={href} className="nav-link gap-1.5">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0" aria-hidden="true">
                      {icon}
                    </svg>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav" data-reveal>
          {[primaryLinks, secondaryLinks].map((links) => (
            <ul key={links[0].title}>
              {links.map(({ title, href }) => <li key={href}><Link className="nav-link" href={href}>{title}</Link></li>)}
            </ul>
          ))}
        </nav>
        <div data-reveal>
          <h2>Contact &amp; reservations</h2>
          <p>
            Email: <a href="mailto:Info@fatimahotel.rw" className="underline underline-offset-4">Info@fatimahotel.rw</a>
          </p>
          <BookingButton className="hotel-button">Book your stay</BookingButton>
        </div>
      </div>
      <p className="footer-copyright">© Fatima Hotel</p>
    </footer>
  );
}
