import { BookingProvider } from "@/components/home/BookingBar";
import ScrollEffects from "@/components/ui/ScrollEffects";
import Footer from "@/components/layout/Footer";
import type { Metadata, Viewport } from "next";
import TopHeader from "@/components/layout/TopHeader";
import Header from "@/components/layout/Header";
import "./globals.css";

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#626000" };

export const metadata: Metadata = {
  title: {
    default: "Fatima Hotel",
    template: "%s | Fatima Hotel",
  },
  description:
    "Welcome to Fatima Hotel. Discover comfortable accommodation, warm hospitality and memorable experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <span id="scroll-threshold" aria-hidden="true" />
        <BookingProvider>
          <TopHeader />
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </BookingProvider>
        <ScrollEffects />
      </body>
    </html>
  );
}
