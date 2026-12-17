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

export const metadata: Metadata = {
  title: "Jugal & Avni | The Beginning of Forever — 26–28 Feb 2027",
  description:
    "Royal Wedding Invitation of Jugal & Avni hosted by The Panchal Family at Shiv Vilas Resort, Kukas, Jaipur (26–28 February 2027).",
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
