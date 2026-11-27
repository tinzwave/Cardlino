import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { SERVICES, SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const title = "Cardlino Digital Solutions | VTU, Digital Finance & Software";
const description =
  "Empowering Lives Through Technology. CAC-registered provider of VTU services, digital financial solutions, software development, IT consultancy and innovative digital services. Call 0907 097 0162.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  keywords: [
    "VTU Nigeria",
    "buy airtime and data",
    "digital financial solutions",
    "software development Nigeria",
    "IT consultancy Nigeria",
    "Cardlino Digital Solutions",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_NG", url: "/", siteName: SITE.name, title, description },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  slogan: SITE.tagline,
  description,
  url: SITE.url,
  telephone: SITE.phone.intl,
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${manrope.variable} ${sora.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
