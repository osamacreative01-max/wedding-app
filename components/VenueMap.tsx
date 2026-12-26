"use client";

import { useEffect, useRef, useState } from "react";
import { directionsLink, mapEmbed } from "@/lib/site";

/** A live map. A click anywhere on it opens Google Maps with the way from the visitor's location. */
export default function VenueMap({ place }: { place: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="map" ref={box}>
      {near && <iframe key={place} src={mapEmbed(place)} title={`Map of ${place}`} tabIndex={-1} />}
      <a href={directionsLink(place)} target="_blank" rel="noopener">
        <span className="btn">Get directions to {place}</span>
      </a>
    </div>
  );
}
