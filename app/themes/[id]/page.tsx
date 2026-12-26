import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Frame from "@/components/Frame";
import JsonLd from "@/components/JsonLd";
import LivePhone from "@/components/LivePhone";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { themePages } from "@/lib/content";
import { demoLink, orderLink, site, themes, type Theme } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => themes.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { title, description } = themePages[id as Theme["id"]];
  return { title, description, ...(site.url && { alternates: { canonical: `/themes/${id}/` } }), openGraph: { title, description, type: "website", siteName: site.name, ...(site.url && { url: `/themes/${id}/`, images: ["/share.jpg"] }) } };
}

export default async function ThemePage({ params }: Props) {
  const { id } = await params;
  const t = themes.find((x) => x.id === id)!;
  const c = themePages[t.id];
  const others = themes.filter((x) => x.id !== t.id);
  return (
    <Frame>
      <section className="one" style={{ "--bg": t.bg, "--ink": t.ink, "--btn": t.button, "--btn-ink": t.buttonInk, "--face": `var(--f-${t.id})` } as CSSProperties}>
        <div className="wrap row">
          <div className="words">
            <h1>{c.h1}</h1>
            <p>{c.intro}</p>
            <div className="acts">
              <a className="btn" href={demoLink(t.id)} target="_blank" rel="noopener">Open the {t.name} demo</a>
              <a className="btn line" href={orderLink(t.name)} target="_blank" rel="noopener"><WhatsAppIcon />Order this theme</a>
            </div>
          </div>
          <LivePhone id={t.id} name={t.name} />
        </div>
      </section>
      <section className="story">
        <div className="wrap">
          <div className="shots">
            {[["date", "date and venue"], ["events", "event card"], ["rsvp", "reply form"]].map(([s, alt]) => (
              <img key={s} src={`/shots/${t.id}-${s}.webp`} alt={`${t.name} wedding invitation: ${alt}`} width={720} height={1480} loading="lazy" />
            ))}
          </div>
          <div className="parts">
            {c.parts.map((p) => <div key={p.h}><h2>{p.h}</h2><p>{p.p}</p></div>)}
            <a className="btn" href={`/?theme=${t.id}#order`}>Send your details for {t.name}</a>
          </div>
        </div>
      </section>
      <section className="others">
        <div className="wrap">
          <h2>See the other themes</h2>
          <ul>
            {others.map((o) => (
              <li key={o.id}>
                <a href={`/themes/${o.id}/`} style={{ "--bg": o.bg, "--ink": o.ink, "--face": `var(--f-${o.id})` } as CSSProperties}>
                  <img src={`/shots/${o.id}-small.webp`} alt="" width={400} height={822} loading="lazy" /><span>{o.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {site.url && <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: t.name, item: `${site.url}/themes/${t.id}/` },
      ] }} />}
    </Frame>
  );
}
