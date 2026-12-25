import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import Providers from "@/components/Providers";
import AskPCS from "@/components/AskPCS";
import { SITE_URL } from "@/data/nav";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const hero = Orbitron({ subsets: ["latin"], variable: "--font-hero" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const fontVariables = [sans, display, hero, mono].map((font) => font.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UH Parallel Computing Society — The Future of Computing is Parallel",
    template: "%s — UH PCS",
  },
  description:
    "The University of Houston Parallel Computing Society teaches students GPU computing, CUDA, parallel programming, and high-performance systems through workshops, projects, and industry events.",
  keywords: [
    "University of Houston",
    "Parallel Computing",
    "CUDA",
    "GPU",
    "HPC",
    "student organization",
  ],
  openGraph: {
    title: "UH Parallel Computing Society",
    description:
      "The future of computing is parallel. Workshops, projects, and industry events for UH students.",
    type: "website",
    siteName: "UH PCS",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030604",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:border focus:border-lineActive focus:bg-obsidian focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-mint"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <AskPCS />
      </body>
    </html>
  );
}
