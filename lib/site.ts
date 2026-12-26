// Change these lines to make the site yours.
export const site = {
  name: "Online Wedding Card",
  // Digits only, with country code
  whatsapp: "923401313713",
  phone: "0340 1313713",
  // Your web address once the site is online, such as "https://yourname.com" (no slash at the end).
  // Google needs it for the sitemap, and WhatsApp for the picture that shows when you share the link.
  url: "https://wedding-card-studioo.vercel.app",
};

export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const orderLink = (theme?: string) =>
  whatsappLink(theme ? `Assalam o Alaikum, I would like the ${theme} wedding invite.` : "Assalam o Alaikum, I would like a wedding invitation website.");

/** The host serves demo/barf.html at /demo/barf/ and answers 404 on the .html address. The local preview only knows the file. */
export const demoLink = (id: string) => (process.env.NODE_ENV === "development" ? `/demo/${id}.html` : `/demo/${id}/`);

/** Leaves out the starting point, so Google Maps begins from the visitor's own location. */
export const directionsLink = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;
export const mapEmbed = (place: string) => `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=14&output=embed`;

export type Theme = {
  id: "barf" | "noor" | "shalimar" | "samandar" | "lifafa";
  name: string;
  opening: string;
  suits: string;
  /** background, text, button, button text, niche in the hero */
  bg: string;
  ink: string;
  button: string;
  buttonInk: string;
  /** one repeating tile of the paper edge: width and path, drawn in a 40px tall strip */
  edge: { w: number; d: string };
};

export const themes: Theme[] = [
  {
    id: "barf",
    name: "Barf",
    opening: "A frosted window under winter flowers swings open, and you fly out into a snowy valley at night.",
    suits: "Made for December and January weddings.",
    bg: "#14305a",
    ink: "#f7fbfd",
    button: "#f5b657",
    buttonInk: "#0b1a33",
    edge: { w: 220, d: "M0 40V26Q26 4 58 24Q84 2 122 22Q150 6 176 24Q200 10 220 26V40Z" },
  },
  {
    id: "noor",
    name: "Noor",
    opening: "A gold and white paper flower turns and unlocks, and four carved panels slide away into light.",
    suits: "Made for a nikah or a formal dinner.",
    bg: "#e2c78e",
    ink: "#3d2a10",
    button: "#4a3212",
    buttonInk: "#fff8e6",
    edge: { w: 60, d: "M0 40V30Q6 29 8 23Q15 14 30 5Q45 14 52 23Q54 29 60 30V40Z" },
  },
  {
    id: "shalimar",
    name: "Shalimar",
    opening: "Carved doors swing open on a garden with marigold strings, lotus flowers and a peacock.",
    suits: "Made for spring weddings and garden venues.",
    bg: "#12573f",
    ink: "#fff8e6",
    button: "#f4c95d",
    buttonInk: "#0c3b2e",
    edge: { w: 48, d: "M0 40V34H6C6 20 20 22 24 4C28 22 42 20 42 34H48V40Z" },
  },
  {
    id: "samandar",
    name: "Samandar",
    opening: "A paper boat sails into the sunset, the sun fills the screen, and your names appear inside it.",
    suits: "Made for seaside venues and evening weddings.",
    bg: "#f6a26b",
    ink: "#3a1436",
    button: "#4d1f49",
    buttonInk: "#fff7ea",
    edge: { w: 120, d: "M0 40V30Q30 6 60 22T120 30V40Z" },
  },
  {
    id: "lifafa",
    name: "Lifafa",
    opening: "A sealed envelope opens, and the camera moves into the letter and through five paper arches.",
    suits: "Made for a classic red baraat.",
    bg: "#8e1b22",
    ink: "#fbf3e4",
    button: "#f0c4bc",
    buttonInk: "#5e0e16",
    edge: { w: 48, d: "M0 40V30A24 22 0 0 1 48 30V40Z" },
  },
];

export const edgeImage = (t: Theme) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${t.edge.w}" height="40"><path d="${t.edge.d}" fill="${t.bg}"/></svg>`,
  )}")`;
