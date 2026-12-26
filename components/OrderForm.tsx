"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { directionsLink, themes, whatsappLink } from "@/lib/site";
import VenueMap from "./VenueMap";
import WhatsAppIcon from "./WhatsAppIcon";

const events = ["Dholki", "Mehndi", "Nikah", "Baraat", "Walima"];

/** Turns the answers into one tidy WhatsApp message. Nothing is stored or sent anywhere else. */
export default function OrderForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [link, setLink] = useState("");
  const [place, setPlace] = useState("");
  const [theme, setTheme] = useState("");

  useEffect(() => {
    const wanted = themes.find((t) => t.id === new URLSearchParams(location.search).get("theme"));
    if (wanted) setTheme(wanted.name);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const wrong: Record<string, string> = {};
    if (!v("name")) wrong.name = "Please write your name.";
    if (v("phone").replace(/\D/g, "").length < 10) wrong.phone = "Please write your full WhatsApp number.";
    setErrors(wrong);
    setLink("");
    const first = Object.keys(wrong)[0];
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
      return;
    }
    const day = v("date") && new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${v("date")}T00:00:00Z`));
    const lines = [
      ["Name", v("name")],
      ["WhatsApp", v("phone")],
      ["Couple", v("couple")],
      ["Events", d.getAll("events").join(", ")],
      ["Main date", day],
      ["Venue", v("venue")],
      ["Map", v("venue") && directionsLink(v("venue"))],
      ["Theme", v("theme") || "Not decided yet"],
      ["Guests", v("guests")],
      ["Notes", v("notes")],
    ].filter(([, value]) => value);
    const url = whatsappLink(`Assalam o Alaikum, I would like a wedding invitation website.\n\n${lines.map(([k, value]) => `${k}: ${value}`).join("\n")}`);
    setLink(url);
    window.open(url, "_blank", "noopener");
  };

  const field = (name: string) => ({
    name,
    id: `o-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
  });
  const problem = (name: string) => errors[name] && <p className="wrong" id={`e-${name}`}>{errors[name]}</p>;

  return (
    <form className="order" ref={form} onSubmit={submit} noValidate>
      <div className="f">
        <label htmlFor="o-name">Your name</label>
        <input {...field("name")} autoComplete="name" maxLength={80} />
        {problem("name")}
      </div>
      <div className="f">
        <label htmlFor="o-phone">Your WhatsApp number</label>
        <input {...field("phone")} type="tel" autoComplete="tel" maxLength={20} />
        {problem("phone")}
      </div>
      <div className="f">
        <label htmlFor="o-couple">Bride and groom <i>optional</i></label>
        <input {...field("couple")} maxLength={120} />
      </div>
      <div className="f">
        <label htmlFor="o-date">Main wedding date <i>optional</i></label>
        <input {...field("date")} type="date" />
      </div>
      <fieldset className="wide">
        <legend>Which events? <i>optional</i></legend>
        <div className="chips">
          {events.map((x) => (
            <label key={x}><input type="checkbox" name="events" value={x} /><span>{x}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="f wide">
        <label htmlFor="o-venue">Venue and city <i>optional</i></label>
        <input {...field("venue")} maxLength={160} onBlur={(e) => setPlace(e.target.value.trim())} />
        {place && <VenueMap place={place} />}
      </div>
      <div className="f">
        <label htmlFor="o-theme">Theme</label>
        <select {...field("theme")} value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="">Help me choose</option>
          {themes.map((t) => <option key={t.id}>{t.name}</option>)}
        </select>
      </div>
      <div className="f">
        <label htmlFor="o-guests">About how many guests? <i>optional</i></label>
        <input {...field("guests")} inputMode="numeric" maxLength={10} />
      </div>
      <div className="f wide">
        <label htmlFor="o-notes">Anything else? <i>optional</i></label>
        <textarea {...field("notes")} rows={3} maxLength={600} />
      </div>
      <div className="wide">
        <button className="btn whats" type="submit"><WhatsAppIcon />Continue on WhatsApp</button>
        <p className="after" role="status">
          {link ? <>Your message is ready in WhatsApp. Press send there to reach us. <a href={link} target="_blank" rel="noopener">Open WhatsApp again</a></> : "This page does not store your details. They go only into your own WhatsApp message."}
        </p>
      </div>
    </form>
  );
}
