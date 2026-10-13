/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, addresses, the radio broadcast, rental prices and the
 * church's story. Most of it comes word for word from the church's old site.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://esbc2400.dfd.llc";

/** Anything not on the church's own domain is a preview and stays out of search. */
export const isDemo = !/(^|\.)easternstarmissionarybaptist\.org$/.test(new URL(siteUrl).hostname);

export const church = {
  name: "Eastern Star Missionary Baptist Church",
  short: "Eastern Star",
  welcome: "We Want To See YOU, At The STAR!!",
  motto: "If we strive together, we will arrive together.",
  city: "Louisville",
  stateCode: "KY",
  zip: "40211",
  // (502) 618-0121, base64 so it never sits in the HTML. See components/Phone.tsx.
  phoneB64: "NTAyNjE4MDEyMQ==",
  founded: 1911,
  /** The anniversary is kept in February (the 115th was Sunday, Feb. 15, 2026). */
  anniversaryMonth: 2,
  facebook: "https://www.facebook.com/esbc2400howardst",
  instagram: "https://www.instagram.com/esbc2400/",
  youtube: "https://www.youtube.com/channel/UChBscVEdSsPjhPi6kulJwZQ",
  cashApp: "https://cash.app/$2400Howardst",
  cashTag: "$2400Howardst",
};

/**
 * Where things happen. We worship in our fellowship hall, the Family Life Center.
 * The brick church on Howard Street is rented to No More Limits Christian Church.
 */
export const places = {
  flc: {
    name: "Dr. Alex J. Moses Sr. Family Life Center",
    street: "824 S. 24th Street",
    note: "Our fellowship hall. All our services are held here",
    geo: { lat: 38.246574, lng: -85.792334 },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=824+S+24th+St,+Louisville,+KY+40211",
    embed: "https://maps.google.com/maps?q=824+S+24th+St,+Louisville,+KY+40211&z=16&output=embed",
  },
  annex: {
    name: "The church on Howard Street",
    street: "2400 Howard Street",
    note: "Rented to No More Limits Christian Church",
    tenant: "No More Limits Christian Church",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=2400+Howard+St,+Louisville,+KY+40211",
  },
};

export const pastor = {
  name: "Rev. Marcus S. Moses",
  role: "Pastor",
  photo: "/photos/pastor-moses.webp",
  quote:
    "We must remember that to live like God means that we live differently & we should be proud to speak of his goodness. So we must spread our wings and soar as God would want us to, wanting the best because eagle's don't hang with chickens!",
};

/** Whole years since 1911, rolling over each February with the anniversary. */
export function yearsOfService(now = new Date()) {
  let years = now.getFullYear() - church.founded;
  if (now.getMonth() + 1 < church.anniversaryMonth) years -= 1;
  return years;
}

export type Gathering = {
  name: string;
  day: "Sunday" | "Wednesday" | "Thursday";
  time: string;
  note: string;
  /** 0 = Sunday, for the plan-a-visit form. */
  weekday: number;
};

export const weekly: Gathering[] = [
  { name: "Sunday School", day: "Sunday", time: "9:30 am", note: "9:30 – 10:30 in the Family Life Center", weekday: 0 },
  {
    name: "Morning Worship",
    day: "Sunday",
    time: "11:00 am",
    note: "Livestreamed on Facebook and YouTube",
    weekday: 0,
  },
  { name: "Bible Study", day: "Wednesday", time: "6:00 pm", note: "Fellowship meal at 5:30", weekday: 3 },
  { name: "Prayer Service", day: "Thursday", time: "6:30 pm", note: "Thursday night prayer", weekday: 4 },
];

/** Feeding the homeless. Every Wednesday at noon, and the 1st and 3rd Saturday of the month. */
export const feeding = {
  name: "Feeding the Homeless",
  when: "Wednesdays at 12 noon · 1st & 3rd Saturdays",
  short: "Wed 12 noon · 1st & 3rd Sat",
};

/** Sundays at 8 am on the radio. */
export const radio = {
  time: "Sundays · 8:00 am",
  stations: [
    { band: "FM", freq: "104.7", name: "The New Praize 104.7 FM" },
    { band: "AM", freq: "1350", name: "WLOU 1350 AM" },
  ],
  listenUrl: "https://www.wlouonline.com/listen/",
};

/** The Family Life Center rental sheet, as the church published it (prices effective November 2025). */
export const rental = {
  effective: "November 2025",
  capacity: 465,
  squareFeet: "6,011",
  deposit:
    "$300 non-refundable deposit due upon booking and signing of the contract. The remaining balance is due one week before the booking date. No payments are taken on the day of the event.",
  prices: [
    { price: "$875", name: "Regular rental", detail: "5 hours, plus 2 hours for setup before your event" },
    { price: "$675", name: "Funeral or memorial service with wake", detail: "3 hours" },
    { price: "$565", name: "Repast", detail: "4 hours · $50 each additional hour" },
    { price: "$1,050", name: "Funeral and repast", detail: "Combined discount" },
    { price: "$1,350", name: "Weddings & full-day rentals", detail: "7+ hours · $100 per hour for a rehearsal" },
    { price: "$500", name: "Rehearsal dinner", detail: "4 hours · $50 each additional hour" },
  ],
  included: ["Tables and chairs", "Wi-Fi", "Cleaning fee", "A church representative on site the whole time"],
  extras: ["Sound system", "Backdrop", "Funeral programs", "Memorial videos", "Monitors for PowerPoint or presentations"],
  rules: [
    "No alcohol, firearms, smoking, illegal substances or profanity on church premises, including music with profanity.",
    "All events must end by 9:30 pm on Saturday nights.",
    "Clean-up, breakdown and rental pick-up must be finished one hour before the event ends. No exceptions.",
  ],
  uses: ["Church banquets", "Conferences", "Weddings & receptions", "Funerals & repasts", "Meetings"],
  // Rental contacts. Personal numbers are base64 so they never sit in the HTML.
  contacts: [
    { name: "Sis. Octavia Brooks", phoneB64: "NTAyNTk5MDk4Mg==" },
    { name: "Bro. Turhan Knight", phoneB64: "NTAyMzQ1MzUxOQ==" },
  ],
};

/** Recent Sunday services from the church's YouTube channel. */
export const featuredVideo = {
  id: "YYjf1hgPds8",
  title: "115th Church Anniversary",
  date: "Sunday, February 15, 2026",
};

export const recentVideos = [
  { id: "U5NLRt8-2G0", title: "Sunday Service", date: "April 19, 2026" },
  { id: "w3a17b8NzCo", title: "Sunday Service", date: "April 12, 2026" },
  { id: "TvevLySOVO8", title: "Easter Sunday", date: "April 5, 2026" },
  { id: "Kokw7BPlNmE", title: "Sunday Service", date: "March 29, 2026" },
  { id: "aV5-J9oIsoY", title: "Sunday Service", date: "March 22, 2026" },
  { id: "wFAa9c3g7mk", title: "115th Anniversary · Afternoon Service", date: "February 15, 2026" },
];

/** The church's story. Everything here comes from the church's own site, flyers and newsletter. */
export const story = [
  {
    year: "1911",
    title: "A church is planted",
    body: "Eastern Star was established in 1911 and has stood as a prominent part of this community ever since.",
  },
  {
    year: "Every Sunday",
    title: "On the radio",
    body: "Every Sunday morning at 8, Eastern Star goes out over the air across Louisville on The New Praize 104.7 FM and WLOU 1350 AM.",
  },
  {
    year: "The Star",
    title: "A newsletter of our own",
    body: "The Star newsletter keeps the church family up to date with Sunday School lessons, birthdays, outreach dates and Bible trivia. Sis. Vanessa Hill is its editor.",
  },
  {
    year: "The Family Life Center",
    title: "A house big enough for everyone",
    body: "The Dr. Alex J. Moses Sr. Family Life Center on 24th Street holds up to 465 people. It is our fellowship hall: today we worship there, and the hall is opened to the community for weddings, repasts, banquets and conferences.",
  },
  {
    year: "2026",
    title: "115 years: I Press Toward the Mark",
    body: "On Sunday, February 15, 2026, the church celebrated its 115th anniversary under the theme “I Press Toward the Mark!” (Philippians 3:14), with guest Rev. Octavious Cox, pastor of Greater Good Hope Baptist Church.",
  },
];

export const ministries = [
  {
    name: "Sunday School",
    when: "Sundays · 9:30 am",
    body: "An hour in the Word before worship, from 9:30 to 10:30.",
    photo: "/photos/congregation-seated.webp",
    alt: "Members seated in the Family Life Center sanctuary",
  },
  {
    name: "Wednesday Bible Study",
    when: "Wednesdays · 6:00 pm",
    body: "Bible study with Pastor Marcus, after a fellowship meal at 5:30. “Study to shew thyself approved unto God.”",
    photo: "/photos/worship.webp",
    alt: "The church gathered at the front of the Family Life Center",
  },
  {
    name: "Thursday Night Prayer",
    when: "Thursdays · 6:30 pm",
    body: "Bring your burdens and your praises. We pray together every Thursday night.",
    photo: "/photos/men-singing.webp",
    alt: "Men of the church singing together with microphones",
  },
  {
    name: "Feeding the Homeless",
    when: "Wednesdays 12 noon · 1st & 3rd Saturdays",
    body: "We feed the homeless every Wednesday at noon and on the 1st and 3rd Saturday of each month, and put together hygiene kits: toothpaste, soap, deodorant, washcloths.",
    photo: "/photos/outreach-line.webp",
    alt: "Church volunteers serving food to families at an outreach",
  },
  {
    name: "The Garden",
    when: "Spring to fall",
    body: "Raised beds where members grow greens and vegetables together.",
    photo: "/photos/garden.webp",
    alt: "Church members working in raised garden beds full of greens",
  },
  {
    name: "Kitchen & Hospitality",
    when: "Every fellowship",
    body: "The fellowship meals, the repasts and the anniversary dinners. Nobody leaves the Star hungry.",
    photo: "/photos/kitchen-crew.webp",
    alt: "Three women of the church in aprons beside plates of food",
  },
];

/**
 * Notices: one-off dates. Each hides itself after `endsOn` (Eastern time),
 * so nothing stale stays on the site. Leave the list empty when there is nothing on.
 */
export type Notice = { title: string; when: string; endsOn: string; summary: string };

export const notices: Notice[] = [];

function todayEastern() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

export function currentNotices() {
  const today = todayEastern();
  return notices.filter((n) => n.endsOn >= today);
}

/** The next few dates that fall on a weekday (0 = Sunday), for the visit form. */
export function nextDays(weekday: number, count: number) {
  const out: { value: string; label: string }[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (out.length < count) {
    if (d.getDay() === weekday) {
      out.push({
        value: d.toLocaleDateString("en-CA"),
        label: d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export const nav = [
  { href: "/visit", label: "Visit" },
  { href: "/story", label: "Our Story" },
  { href: "/watch", label: "Watch" },
  { href: "/family-life-center", label: "Rentals" },
  { href: "/give", label: "Give" },
];
