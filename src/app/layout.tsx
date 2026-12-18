import type { Metadata } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Footer, Navbar, SkipLink } from "@/components/site-chrome";
import { SiteProvider } from "@/components/site-provider";
import { BEHANCE_PROFILE_URL } from "@/data/content";

const latin = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-latin", display: "swap" });
const bangla = Hind_Siliguri({ subsets: ["bengali"], variable: "--font-bangla", display: "swap", weight: ["400", "500", "600", "700"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "ইসরাত জাহান শিলা | Israt Jahan Shila — Creative Portfolio",
  description:
    "ইসরাত জাহান শিলার ফ্যাশন, গ্রাফিক ও থ্রিডি মোশন ডিজাইনের পোর্টফোলিও। Fashion, graphic, and 3D motion design portfolio of Israt Jahan Shila, Dhaka, Bangladesh.",
  applicationName: "Israt Jahan Shila — Creative Portfolio",
  creator: "Israt Jahan Shila",
  openGraph: {
    type: "website",
    title: "ইসরাত জাহান শিলা | Israt Jahan Shila — Creative Portfolio",
    description:
      "Fashion, graphic, and 3D motion design portfolio of Israt Jahan Shila, Dhaka, Bangladesh.",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    siteName: "Israt Jahan Shila",
  },
  twitter: {
    card: "summary",
    title: "ইসরাত জাহান শিলা | Israt Jahan Shila — Creative Portfolio",
    description: "Fashion, graphic, and 3D motion design portfolio of Israt Jahan Shila, Dhaka, Bangladesh.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Israt Jahan Shila",
  alternateName: "ইসরাত জাহান শিলা",
  jobTitle: ["Fashion Designer", "Graphic Designer", "3D Motion Designer"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: [BEHANCE_PROFILE_URL],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${latin.variable} ${bangla.variable}`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SiteProvider>
          <MotionConfig reducedMotion="user">
            <div id="top" className="site-shell">
              <SkipLink />
              <Navbar />
              <main id="main-content" tabIndex={-1}>{children}</main>
              <Footer />
            </div>
          </MotionConfig>
        </SiteProvider>
      </body>
    </html>
  );
}
