import type { Metadata, Viewport } from "next";
import { Aref_Ruqaa, Bodoni_Moda, Elsie_Swash_Caps, Hanken_Grotesk, Oleo_Script_Swash_Caps, Rakkas } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-body" });
const lifafa = Rakkas({ subsets: ["latin"], weight: "400", variable: "--f-lifafa" });
const barf = Elsie_Swash_Caps({ subsets: ["latin"], weight: "900", variable: "--f-barf" });
const noor = Bodoni_Moda({ subsets: ["latin"], weight: "600", style: "italic", variable: "--f-noor" });
const shalimar = Aref_Ruqaa({ subsets: ["latin"], weight: "700", variable: "--f-shalimar" });
const samandar = Oleo_Script_Swash_Caps({ subsets: ["latin"], weight: "700", variable: "--f-samandar" });

const description = "Animated digital wedding invitations for mehndi, nikah, baraat and walima. One WhatsApp link with RSVP, map and calendar. See five live demos.";

export const metadata: Metadata = {
  ...(site.url && { metadataBase: new URL(site.url) }),
  title: { default: `Digital Wedding Invitation Websites | ${site.name}`, template: `%s | ${site.name}` },
  description,
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#fbe6df" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[body, lifafa, barf, noor, shalimar, samandar].map((f) => f.variable).join(" ")}>
      <body>{children}</body>
    </html>
  );
}
