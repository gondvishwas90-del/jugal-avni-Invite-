import type { Metadata } from "next";
import { Agentation } from "agentation";
import {
  Alex_Brush,
  Cinzel,
  Cinzel_Decorative,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const royalSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-royal",
});

const royalDisplay = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-royal",
});

const royalCalligraphy = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-calligraphy",
});

const royalFestivitiesDisplay = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
});

const royalFestivitiesScript = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://jugal-avni-invite-steel.vercel.app");

const INVITE_TITLE = "Jugal & Avni | The Beginning of Forever — 26–28 Feb 2027";
const INVITE_DESCRIPTION =
  "The Panchal Family cordially invites you to celebrate the wedding of Jugal & Avni";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: INVITE_TITLE,
  description: INVITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Jugal & Avni Wedding",
    title: INVITE_TITLE,
    description: INVITE_DESCRIPTION,
    images: [
      {
        url: "/images/og-wedding-card.jpg",
        secureUrl: `${SITE_URL}/images/og-wedding-card.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Jugal & Avni Wedding at Shiv Vilas Resort, Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: INVITE_TITLE,
    description: INVITE_DESCRIPTION,
    images: ["/images/og-wedding-card.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        bodyFont.variable,
        royalSerif.variable,
        royalDisplay.variable,
        royalCalligraphy.variable,
        royalFestivitiesDisplay.variable,
        royalFestivitiesScript.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-[#fdf9f3] text-[#360918]">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if('scrollRestoration'in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);}catch(e){}`,
          }}
        />
        {children}
        {process.env.NODE_ENV === "development" ? <Agentation /> : null}
      </body>
    </html>
  );
}
