import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { DiscordFab } from "@/components/DiscordFab";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SiteHeader } from "@/components/SiteHeader";
import { assetUrl } from "@/lib/site";
import "./globals.css";

const iconHref = assetUrl("/assets/icon.png");

export const metadata: Metadata = {
  title: "Mosyn Studio: motion graphics editor for Windows",
  description:
    "Mosyn Studio is a free, open-source motion graphics editor for Windows, written in Rust. It renders on the GPU with wgpu and exports through FFmpeg. MIT License.",
  openGraph: {
    type: "website",
    title: "Mosyn Studio: motion graphics editor for Windows",
    description:
      "Native Rust app. wgpu renderer, multi-track timeline with Bezier curves, 80 effects, FFmpeg export. MIT License.",
  },
  icons: {
    icon: [{ url: iconHref, type: "image/png" }],
    apple: [{ url: iconHref, type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

const INTRO_BOOT_SCRIPT = `(function(){try{var r=document.documentElement;var m=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var p=location.pathname.replace(/\\/+$/,"");var isHome=p===""||p==="/mosyn-studio-web";if(isHome&&!m&&!location.hash){r.classList.add("intro");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href={iconHref} />
        <Script id="intro-boot" strategy="beforeInteractive">
          {INTRO_BOOT_SCRIPT}
        </Script>
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <DiscordFab />
        <RevealOnScroll />
      </body>
    </html>
  );
}
