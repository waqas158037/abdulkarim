import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/content/site";
import { experience } from "@/content/experience";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  display: "swap",
});

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.contact.linkedin }],
  creator: site.name,
  keywords: [
    "Abdul Karim",
    "Software Engineer",
    ".NET Developer",
    "ASP.NET Core",
    "Blazor",
    "C#",
    "Full-Stack Developer",
    "Payment Integration",
    "Azure",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
    firstName: "Abdul",
    lastName: "Karim",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#070707",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.contact.email}`,
  telephone: site.contact.phoneE164,
  sameAs: [site.contact.linkedin],
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: "The Islamia University of Bahawalpur" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" id="top" className={`${geist.variable} ${geistMono.variable} ${instrument.variable} antialiased`}>
      <body className="grain">
        <noscript>
          <style>{`.intro-curtain{display:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-ember px-5 py-3 font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
