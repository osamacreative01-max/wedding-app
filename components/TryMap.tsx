"use client";

import { useState, type FormEvent } from "react";
import VenueMap from "./VenueMap";

export default function TryMap() {
  const [text, setText] = useState("Shalimar Gardens, Lahore");
  const [place, setPlace] = useState(text);
  const show = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) setPlace(text.trim());
  };
  return (
    <div className="try">
      <form onSubmit={show}>
        <label htmlFor="try-place">Hall name and city</label>
        <div>
          <input id="try-place" value={text} onChange={(e) => setText(e.target.value)} onFocus={(e) => e.target.select()} maxLength={120} autoComplete="off" />
          <button className="btn" type="submit">Show on map</button>
        </div>
      </form>
      <VenueMap place={place} />
    </div>
  );
}
