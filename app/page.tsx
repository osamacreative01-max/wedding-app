import type { Metadata } from "next";
import type { CSSProperties } from "react";
import LivePhone from "@/components/LivePhone";
import Frame from "@/components/Frame";
import JsonLd from "@/components/JsonLd";
import OrderForm from "@/components/OrderForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { faqs, included, steps } from "@/lib/content";
import { demoLink, edgeImage, orderLink, site, themes, whatsappLink } from "@/lib/site";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

const replies = [
  ["Fatima Noor", "Yes", 4],
  ["Ahmed Bashir", "Yes", 2],
  ["Hira Saleem", "No", 0],
  ["Kamran Iqbal", "Yes", 5],
  ["Nida Javed", "Yes", 3],
] as const;

/** The same card turned to other colours, to show what a custom card can look like. */
const hues = [["green", 125], ["blue", 205], ["red", 0], ["plum", 320], ["brown", 35]] as const;

const title = `Digital Wedding Invitation Websites | ${site.name}`;
export const metadata: Metadata = {
  ...(site.url && { alternates: { canonical: "/" } }),
  openGraph: { title, description: "Animated shadi cards for phones, with RSVP, map and calendar.", type: "website", siteName: site.name, ...(site.url && { url: "/", images: ["/share.jpg"] }) },
};

export default function Home() {
  return (
    <Frame>
        <section className="hero wrap">
          <div className="lead">
            <h1>Digital wedding invitations that open like a little film</h1>
            <div>
              <p>Your shadi card as an animated website. Send one link on WhatsApp, and guests see every event, get directions and tell you if they are coming.</p>
              <div className="acts"><a className="btn" href={`#${themes[0].id}`}>See the themes</a><a className="btn line" href="#order">Order an invite</a></div>
            </div>
          </div>
          <ul className="niches">
            {themes.map((t, i) => (
              <li key={t.id} style={vars({ "--bg": t.bg, "--ink": t.ink, "--i": i, "--face": `var(--f-${t.id})` })}>
                <a href={`#${t.id}`}>
                  <span>{t.name}</span>
                  <img src={`/shots/${t.id}-small.webp`} alt={`${t.name} wedding invitation website on a phone`} width={400} height={822} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {themes.map((t, i) => {
          const buy = orderLink(t.name);
          return (
            <section
              key={t.id}
              id={t.id}
              className={`theme ${i % 2 ? "flip" : ""}`}
              aria-labelledby={`${t.id}-h`}
              style={vars({
                "--bg": t.bg, "--ink": t.ink, "--btn": t.button, "--btn-ink": t.buttonInk,
                "--edge": edgeImage(t), "--edge-w": `${t.edge.w}px`, "--face": `var(--f-${t.id})`,
              })}
            >
              <div className="wrap row">
                <div className="words">
                  <h2 id={`${t.id}-h`}>{t.name}</h2>
                  <p>{t.opening}</p>
                  <p>{t.suits}</p>
                  <div className="acts">
                    <a className="btn" href={demoLink(t.id)} target="_blank" rel="noopener">Open the {t.name} demo</a>
                    <a className="btn line" href={buy} target="_blank" rel="noopener"><WhatsAppIcon />Order this theme</a>
                  </div>
                  <a className="more" href={`/themes/${t.id}/`}>More about {t.name}</a>
                </div>
                <div className="stage">
                  <img className="still a" src={`/shots/${t.id}-date.webp`} alt={`${t.name}: date and venue`} width={720} height={1480} loading="lazy" />
                  <LivePhone id={t.id} name={t.name} />
                  <img className="still b" src={`/shots/${t.id}-events.webp`} alt={`${t.name}: event card`} width={720} height={1480} loading="lazy" />
                </div>
              </div>
            </section>
          );
        })}

        <section className="custom" id="custom" aria-labelledby="custom-h">
          <div className="wrap row">
            <div className="words">
              <h2 id="custom-h">Custom cards, made for your shadi</h2>
              <p>Want a design of your own? Tell us your colours, your venue and the style you like, and we make a card that only you have.</p>
              <p>Or take one of the five themes and we change it to match your outfits or your printed card.</p>
              <div className="acts">
                <a className="btn" href={whatsappLink("Assalam o Alaikum, I would like a custom wedding card with my own design.")} target="_blank" rel="noopener"><WhatsAppIcon />Ask for a custom card</a>
              </div>
            </div>
            <ul className="hues" aria-label="One theme in five colours">
              {hues.map(([colour, turn]) => (
                <li key={colour}><img src="/shots/lifafa-small.webp" alt={`Lifafa theme in ${colour}`} width={400} height={822} loading="lazy" style={{ filter: `hue-rotate(${turn}deg)` }} /></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sheet" aria-labelledby="sheet-h">
          <div className="wrap">
            <h2 id="sheet-h">Every reply lands in your Google Sheet</h2>
            <div className="flow">
              <div className="phone"><div className="screen">
                <img className="poster" src="/shots/shalimar-rsvp.webp" alt="Reply form filled in for Fatima Noor, coming with 4 people" width={720} height={1480} loading="lazy" />
              </div></div>
              <div className="side">
                <table>
                  <thead><tr><th scope="col">Name</th><th scope="col">Coming</th><th scope="col">Guests</th></tr></thead>
                  <tbody>
                    {replies.map(([name, coming, guests]) => (
                      <tr key={name}><td>{name}</td><td>{coming}</td><td>{guests}</td></tr>
                    ))}
                  </tbody>
                </table>
                <ul>
                  <li>If someone replies again, their new answer replaces the old one.</li>
                  <li>Guests can also send the same reply on WhatsApp.</li>
                  <li>One tap adds the date to a calendar. Another opens the venue in Google Maps.</li>
                  <li>A private page shows your guest total, behind a password you choose.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="included" id="included" aria-labelledby="inc-h">
          <div className="wrap">
            <h2 id="inc-h">One digital invitation for every event of the shadi</h2>
            <div className="grid">
              {included.map((x) => <div key={x.h}><h3>{x.h}</h3><p>{x.p}</p></div>)}
            </div>
          </div>
        </section>

        <section className="ask" id="order" aria-labelledby="order-h">
          <div className="wrap">
            <div>
              <h2 id="order-h">Order your wedding invitation</h2>
              <ol>
                {steps.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.p}</p></li>)}
              </ol>
              <a className="call" href={orderLink()} target="_blank" rel="noopener"><WhatsAppIcon />{site.phone}</a>
            </div>
            <OrderForm />
          </div>
        </section>

        <section className="faq" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <h2 id="faq-h">Questions about digital wedding invitations</h2>
            <div>
              {faqs.map((f, i) => <details key={f.q} open={i === 0}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>)}
            </div>
          </div>
        </section>

        <JsonLd data={{ "@graph": [
          { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, telephone: `+${site.whatsapp}`, ...(site.url && { url: `${site.url}/` }) },
          { "@type": "Service", name: "Digital wedding invitation websites", serviceType: "Wedding invitation design", provider: { "@id": `${site.url}/#org` } },
          { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ] }} />
    </Frame>
  );
}
