import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/data";
import { Header } from "@/components/sites/chillspa/header";
import { Footer } from "@/components/sites/chillspa/footer";
import { BookingModal } from "@/components/sites/chillspa/booking";


export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.tagline,
  icons: { icon: site.favicon },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Playfair+Display:wght@400;600;700&display=swap" />
      </head>
      <body className="flex min-h-screen flex-col bg-white font-sans text-[15px] font-light text-spa-text">
        <script src="/demo-form.js" async />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BookingModal />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
