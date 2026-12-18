import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SmoothScrollMotion } from "@/components/SmoothScrollMotion";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.powerseven.co.zw"),
  title: {
    default: "Power Seven Canvas & Industrial | Built to Last",
    template: "%s | Power Seven Canvas & Industrial",
  },
  description:
    "Zimbabwe's trusted manufacturer of canvas and PVC products since 2002. Branded tautliners, safari & relief tents, bakkie covers, tarpaulins, and mining protective wear in Harare and Bulawayo.",
  icons: {
    icon: "/img/psc-mark.jpg",
    apple: "/img/psc-mark.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_ZW",
    url: "https://www.powerseven.co.zw/",
    siteName: "Power Seven Canvas & Industrial",
    title: "Power Seven Canvas & Industrial | Power in Every Product. Built to Last.",
    description:
      "Custom canvas and PVC manufacturing in Harare and Bulawayo: branded tautliners, safari & relief tents, tarpaulins, bakkie covers, and industrial protection.",
    images: [{ url: "/img/truck-full-wrap.jpg", width: 1200, height: 630, alt: "Power Seven Canvas & Industrial" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#3e4095",
};

const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Power Seven Canvas & Industrial",
  url: "https://www.powerseven.co.zw/",
  logo: "https://www.powerseven.co.zw/img/psc-logo.webp",
  image: "https://www.powerseven.co.zw/img/truck-full-wrap.jpg",
  foundingDate: "2002",
  description:
    "Canvas and PVC manufacturing in Zimbabwe: branded tautliners, tarpaulins, safari tents, relief tents, bakkie covers, boat covers, and mining protective wear.",
  telephone: "+263-242-667314",
  email: "saleshre@powerseven.co.zw",
  openingHours: "Mo-Fr 07:30-16:00",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "451 Sandton industrial area, Mt Hampden",
      addressLocality: "Harare",
      addressCountry: "ZW",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "7 Swansea street, Belmont",
      addressLocality: "Bulawayo",
      addressCountry: "ZW",
    },
  ],
  sameAs: [
    "https://facebook.com/PowerSevenCanvas/",
    "https://x.com/powersevenZW",
    "https://instagram.com/power_seven_canvas/",
    "https://zw.linkedin.com/company/power-seven-canvas-and-industrial",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSONLD) }}
        />
      </head>
      <body>
        <div id="frame" className="site">
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <SmoothScrollMotion />
        </div>
      </body>
    </html>
  );
}
