import type { Theme } from "./site";

/** Words for each theme's own page. title and description are what Google shows. */
export const themePages: Record<Theme["id"], { title: string; description: string; h1: string; intro: string; parts: { h: string; p: string }[] }> = {
  barf: {
    title: "Barf: Winter Wedding Invitation Website",
    description: "A winter wedding invitation website in navy and ice blue. A frosted window opens on a snowy valley. See the live demo and order on WhatsApp.",
    h1: "Barf, a winter wedding invitation",
    intro: "Barf means snow. This digital invitation is for shadis in December and January, when evenings are cold and guests arrive in velvet and shawls.",
    parts: [
      { h: "The opening", p: "Your guest sees a frosted window under a garland of white and blue paper flowers. One tap melts the frost, the window swings open, and the view moves out over pine trees, snowy peaks and a small house with its lights on. Your names appear under the moon." },
      { h: "Colours and cards", p: "Navy, ice blue and white, with thin lines of gold. The date hangs on a glass ornament, the venue is written on a signpost with snow on top, and each event sits on a card shaped like a house." },
      { h: "Where it fits", p: "A baraat in a warm hall, a walima lunch in winter sun, or a wedding in Murree or another hill station. The demo uses Mall Road, Murree as its venue." },
    ],
  },
  noor: {
    title: "Noor: Nikah Invitation Website in White and Gold",
    description: "A white and gold nikah invitation website with paper arches, a lantern and an animated opening. See the live demo and order on WhatsApp.",
    h1: "Noor, a nikah invitation in white and gold",
    intro: "Noor means light. It is the quietest of the five themes: white paper on white paper, with every edge drawn in gold.",
    parts: [
      { h: "The opening", p: "A large paper flower turns slowly on the cover. After a tap it unlocks, four carved panels slide apart, and light fills the screen. Your names settle inside layered arches with a lantern hanging above them." },
      { h: "Colours and cards", p: "Ivory, champagne and gold, with a little blush in the flowers. The date and event cards have cut corners and a gold border, like a printed nikah card." },
      { h: "Where it fits", p: "A nikah at home or in a mosque, followed by a formal dinner or a walima. The demo has a Nikah, a Dinner and a Walima card, and yours can carry any events you need." },
    ],
  },
  shalimar: {
    title: "Shalimar: Mughal Style Wedding Invitation Website",
    description: "A Mughal garden wedding invitation website in emerald and marigold, with carved doors, a marble palace and a peacock. See the live demo.",
    h1: "Shalimar, a Mughal garden wedding invitation",
    intro: "Shalimar takes its name and its mood from the gardens in Lahore: carved doors, marigold strings, cypress trees and a long pool of water.",
    parts: [
      { h: "The opening", p: "Two emerald doors with gold star panels stand closed, held by a marigold. One tap and they swing back on a garden with a marble palace, lotus flowers and a peacock. Petals fall while your names are written in the arch." },
      { h: "Colours and cards", p: "Emerald green, marigold and lotus pink on warm ivory. The date stands in an arch, the venue is framed in gold, and the event cards are cut like garden windows. Mehndi has a marigold, baraat the peacock and walima a lotus." },
      { h: "Where it fits", p: "Spring weddings, garden and farmhouse venues, and families who like a traditional card. It suits a mehndi as well as it suits a baraat." },
    ],
  },
  samandar: {
    title: "Samandar: Beach Wedding Invitation Website",
    description: "A beach and sunset wedding invitation website in coral, plum and teal. A paper boat sails into the sun. See the live demo and order on WhatsApp.",
    h1: "Samandar, a beach wedding invitation",
    intro: "Samandar means sea. It is the brightest theme, made for sunset weddings by the water and for couples who want colour.",
    parts: [
      { h: "The opening", p: "A folded paper boat floats under bougainvillea flowers. Tap, and it sails towards the sun until the light fills the screen. Your names drop into the middle of the sunset while two sailing boats pass below." },
      { h: "Colours and cards", p: "Plum, coral, orange and deep teal. The date is a ticket, the venue is a postcard with a stamp, and the events are seen through a ship's round window." },
      { h: "Where it fits", p: "Beach huts and seaside lawns in Karachi, dholki nights, and evening receptions. The demo uses Clifton Beach as its venue." },
    ],
  },
  lifafa: {
    title: "Lifafa: Red Baraat Invitation Website",
    description: "A classic red wedding invitation website. A sealed paper envelope opens and petals fall around your names. See the live demo and order on WhatsApp.",
    h1: "Lifafa, a red baraat invitation",
    intro: "Lifafa means envelope. It keeps the best part of a printed shadi card, the moment you open it, and puts it on a phone.",
    parts: [
      { h: "The opening", p: "A blush envelope sits closed with a paper rose for a seal. One tap lifts the flap, the letter rises, and the view passes through five paper arches as petals fall. Your names are at the end, framed in flowers." },
      { h: "Colours and cards", p: "Deep red, ivory and blush. Every flower and leaf is drawn as cut paper with its own shadow, and the event cards are shaped like small arches." },
      { h: "Where it fits", p: "A traditional baraat, and any wedding where red is the main colour. Families who would normally print a red and gold card will feel at home with it." },
    ],
  },
};

export const included = [
  { h: "Mehndi, nikah, baraat and walima", p: "Each event has its own card with the day, time and dress code. Guests swipe from one to the next, so nobody has to ask what to wear." },
  { h: "One link for WhatsApp", p: "Your shadi card is a web page. Paste the link in family groups or send it to one person at a time. Guests need no app and no account." },
  { h: "Add to calendar", p: "A tap on the date saves the wedding in the guest's own calendar, on iPhone or Android." },
  { h: "Each guest's own name", p: "Make a separate link for every family. The card greets them by name, so it feels like it was written for them." },
  { h: "Your family's words", p: "Bismillah, the parents' names, the evening's timings, your pictures and a countdown, with soft music that guests can switch off." },
  { h: "Late changes", p: "If the hall or the time changes, the page is updated and the same link shows the new details. A printed card cannot do that." },
];

export const steps = [
  { h: "Send your details", p: "Fill in this form. It opens WhatsApp with everything written for you." },
  { h: "Check your invite", p: "We talk on WhatsApp, agree the price, and you check names, dates and times before anyone else sees them." },
  { h: "Share one link", p: "Send it to your guests, then watch the replies arrive in your sheet." },
];

export const faqs = [
  { q: "What is a digital wedding invitation website?", a: "It is a wedding card that opens in a phone's browser. It shows your names, events, times and venue, plays an animated opening, and lets guests reply. You send it as a link instead of a photo or a PDF." },
  { q: "Can you make a custom design for us?", a: "Yes. We can make a card with your own colours and style, or change one of the five themes. Send us a picture of your printed card, outfit or decor on WhatsApp and we will tell you the price before any work starts." },
  { q: "Do my guests need to install an app?", a: "No. They tap the link and the invitation opens in the browser they already have." },
  { q: "How do I send the invitation on WhatsApp?", a: "Copy your link and paste it into any chat or group, the same way you would share any website." },
  { q: "Can one invitation show the mehndi, nikah, baraat and walima?", a: "Yes. Every event gets its own card with its date, time and dress code. Tell us in the form which events you are having." },
  { q: "How does the RSVP work?", a: "Guests write their name, choose yes or no, and say how many people are coming. The reply is saved in your Google Sheet. If someone answers again under the same name, the new answer replaces the old one." },
  { q: "Can guests send a message with their reply?", a: "Yes. There is a place for a dua or a few words to the couple. The message is saved in your Google Sheet next to the guest's name." },
  { q: "Can each guest get a card with their own name?", a: "Yes. The invitation has a page where you write a name and get a link for that guest. When they open it, the card greets them by name." },
  { q: "Can we add our own photos and music?", a: "Yes. Send us your pictures and an audio file. If you have no music of your own, the card can play a gentle tune. It starts when the guest opens the card, and one tap turns it off." },
  { q: "Can family abroad watch the wedding?", a: "If you stream it on YouTube or Zoom, we can put a button for it on the invitation." },
  { q: "Who can see the guest list?", a: "The replies are in your own Google Sheet. The invitation also has a private page with your total number of guests, and it opens only with your password." },
  { q: "Can guests get directions to the hall?", a: "Yes. The invitation has a map of your venue. One tap opens Google Maps with the route from where the guest is to the venue." },
  { q: "What if the time or venue changes after I send it?", a: "We update the page. Your guests keep the same link and see the new details the next time they open it." },
  { q: "Can I still print cards?", a: "Yes. Many details fit better on a phone, such as the map and the reply form, but nothing stops you printing cards for elders and sending the link to everyone else." },
  { q: "How much does it cost?", a: "Send the form with your events and the theme you like, and we will tell you the price on WhatsApp before any work starts." },
];
