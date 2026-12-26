"use client";

import { useEffect, useRef, useState } from "react";
import { demoLink } from "@/lib/site";

/**
 * A phone that plays the real invite. The invite only runs while the phone is on
 * screen, so a visitor's device never animates more than one or two at a time.
 */
export default function LivePhone({ id, name }: { id: string; name: string }) {
  const screen = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [take, setTake] = useState(0);

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const size = new ResizeObserver(() => setScale(el.clientWidth / 360));
    size.observe(el);

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setPlaying(false);
          setReady(false);
        } else if (entry.intersectionRatio >= 0.55 && !calm) setPlaying(true);
      },
      { threshold: [0, 0.55] },
    );
    view.observe(el);
    return () => {
      size.disconnect();
      view.disconnect();
    };
  }, []);

  return (
    <div className="live">
      <div className="phone">
        <div className="screen" ref={screen}>
          {playing && scale > 0 && (
            <iframe
              key={take}
              src={`${demoLink(id)}?auto`}
              title={`${name} invite, live demo`}
              style={{ transform: `scale(${scale})` }}
              onLoad={(e) => {
                // a real phone shows no scrollbar
                const page = e.currentTarget.contentDocument?.documentElement;
                if (page) page.style.scrollbarWidth = "none";
                setReady(true);
              }}
            />
          )}
          <img
            className={ready ? "poster off" : "poster"}
            src={`/shots/${id}-cover.webp`}
            alt={ready ? "" : `${name} invite before it opens`}
            width={720}
            height={1480}
            loading="lazy"
          />
        </div>
      </div>
      <button
        type="button"
        className="replay"
        onClick={() => {
          setReady(false);
          setPlaying(true);
          setTake((n) => n + 1);
        }}
      >
        Play the opening again
      </button>
    </div>
  );
}
