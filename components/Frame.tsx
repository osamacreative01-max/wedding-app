import type { CSSProperties, ReactNode } from "react";
import { orderLink, site, themes } from "@/lib/site";
import FloatingWhatsApp from "./FloatingWhatsApp";
import WhatsAppIcon from "./WhatsAppIcon";

/** Header, footer and WhatsApp button shared by every page. */
export default function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top wrap">
        <a className="brand" href="/">{site.name}</a>
        <nav aria-label="Main">
          <a href="/#barf">Themes</a>
          <a href="/#included">What you get</a>
          <a href="/#map">Map</a>
          <a href="/#faq">Questions</a>
        </nav>
        <a className="btn small" href="/#order">Order an invite</a>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <h2>Pick your theme</h2>
          <ul>
            {themes.map((t) => (
              <li key={t.id}><a href={`/themes/${t.id}/`} style={{ "--face": `var(--f-${t.id})` } as CSSProperties}>{t.name}</a></li>
            ))}
          </ul>
          <div className="foot">
            <p>{site.name} makes digital wedding invitation websites for mehndi, nikah, baraat and walima.</p>
            <a className="call" href={orderLink()} target="_blank" rel="noopener"><WhatsAppIcon />{site.phone}</a>
            <p>Names and dates in the demos are made up.</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
