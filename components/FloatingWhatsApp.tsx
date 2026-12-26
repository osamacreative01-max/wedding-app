"use client";

import { useEffect, useState } from "react";
import { orderLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

/** Always one tap away, but steps aside while the order form or footer is on screen. */
export default function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setHidden(seen.size > 0);
    });
    document.querySelectorAll("#order form, footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <a className={hidden ? "float away" : "float"} href={orderLink()} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" tabIndex={hidden ? -1 : undefined}>
      <WhatsAppIcon />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
