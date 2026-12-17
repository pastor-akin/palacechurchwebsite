// Palace Church West Warren — content for the West Warren site.
// Shown at /west-warren and at westwarren.palace.church.
// Edit freely: every page in src/app/west-warren reads from this file.

export const WW_INFO = {
  name: "Palace Church West Warren",
  shortName: "West Warren",
  street: "74 North Street",
  cityLine: "West Warren, MA 01092",
  address: "74 North Street, West Warren, MA 01092",
  phone: "(978) 216-5274",
  phoneHref: "tel:+19782165274",
  email: "church@palacechurch.boston",
  pastor: "Pastor Akin Adeboye",
  pastorShort: "Pastor Akin",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=74+North+Street+West+Warren+MA+01092",
  mapsEmbed:
    "https://www.google.com/maps?q=74+North+Street,+West+Warren,+MA+01092&output=embed",
};

export const WW_SERVICE_TIMES = [
  { day: "Friday", time: "6:30 PM", type: "Worship Service" },
];

// The main (Stoughton) site. Links from West Warren to shared pages
// (giving, courses, salvation) use full addresses so they also work
// when someone is browsing at westwarren.palace.church.
export const MAIN_SITE = "https://palacechurchwebsite.vercel.app";

export const WW_EXPECT = [
  {
    title: "A Warm Welcome",
    text: "Someone will meet you at the door, help you find a seat and answer any questions. Come as you are.",
  },
  {
    title: "Worship & Prayer",
    text: "We open with heartfelt worship and make room to pray together for our families, our town and each other.",
  },
  {
    title: "A Word You Can Use",
    text: "Pastor Akin brings a clear, Bible-centered message you can carry into the rest of your week.",
  },
  {
    title: "Time to Connect",
    text: "Stay after the service to meet people, ask for prayer or just say hello. Nobody has to do life alone.",
  },
];

export const WW_NAV = [
  { label: "About", href: "#about" },
  { label: "Service Times", href: "#visit" },
  { label: "Our Pastor", href: "#pastor" },
  { label: "Contact", href: "#contact" },
];
