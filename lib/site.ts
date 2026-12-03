export const site = {
  name: "A. Morgan",
  role: "Photographer",
  tagline: "Quiet frames of light, place, and people.",
  email: "hello@amorgan.studio",
  location: "Based wherever the light is good",
  intro: {
    title: "Introduction",
    headline:
      "Photographs that keep their distance — and invite you closer.",
    body: [
      "I make photographs that leave room to breathe — landscapes, portraits, and still scenes shaped by careful light and unhurried looking.",
      "Clients come to me for personal sessions, editorial assignments, and print work that holds up on a wall as well as on a screen.",
    ],
  },
  work: {
    title: "My work",
    headline: "A selected set",
    note:
      "Placeholder photographs mark each frame. Swap them for your own files — paths are listed in PLACEHOLDERS.md.",
  },
  pricing: {
    title: "Pricing",
    headline: "Clear rates for sessions, assignments, and prints",
    note:
      "Placed after the gallery so the work sets the tone before the numbers. Final quotes depend on travel, usage, and turnaround.",
  },
  contact: {
    title: "Contact",
    headline: "Write when you have a place, a person, or a brief in mind.",
    body: "The email link sits in the header and here so it is never hard to find. Share dates, location, and what you hope the photographs will hold.",
    hint: "Prefer a short note with preferred dates and location.",
  },
} as const

export const navLinks = [
  { href: "#introduction", label: "Introduction" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const

export type WorkItem = {
  id: string
  title: string
  caption: string
  /** Path or remote URL — replace with your own files under public/work/ */
  src: string
  width: number
  height: number
  /** Desktop grid span out of 12 columns */
  span: number
  /** Optional desktop grid column start (1–12) */
  start?: number
  placeholderNote: string
}

export const work: WorkItem[] = [
  {
    id: "harbor-morning",
    title: "Harbor morning",
    caption: "Coastal series",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    width: 1600,
    height: 1067,
    span: 12,
    placeholderNote: "Hero / gallery large — replace with your coastal or landscape hero",
  },
  {
    id: "window-light",
    title: "Window light",
    caption: "Portrait study",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
    width: 1200,
    height: 1500,
    span: 6,
    placeholderNote: "Portrait — replace with your preferred portrait frame",
  },
  {
    id: "quiet-interior",
    title: "Quiet interior",
    caption: "Still life",
    src: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=80",
    width: 1200,
    height: 900,
    span: 6,
    placeholderNote: "Interior / still — replace with your own still or room study",
  },
  {
    id: "open-field",
    title: "Open field",
    caption: "Landscape",
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=80",
    width: 1400,
    height: 933,
    span: 7,
    placeholderNote: "Landscape — replace with a signature landscape",
  },
  {
    id: "evening-street",
    title: "Evening street",
    caption: "Documentary",
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    width: 1200,
    height: 800,
    span: 5,
    placeholderNote: "Street / documentary — replace with your candid work",
  },
  {
    id: "soft-detail",
    title: "Soft detail",
    caption: "Close study",
    src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80",
    width: 1200,
    height: 1200,
    span: 4,
    start: 5,
    placeholderNote: "Detail / square — replace with a texture or intimate detail",
  },
]

export type PricingTier = {
  name: string
  price: string
  detail: string
  includes: string[]
}

export const pricing: PricingTier[] = [
  {
    name: "Portrait session",
    price: "From $450",
    detail: "90 minutes on location or in studio",
    includes: [
      "Guided posing and light direction",
      "20 edited digital files",
      "Online gallery for two weeks",
    ],
  },
  {
    name: "Half-day assignment",
    price: "From $1,200",
    detail: "Up to four hours for editorial or brand work",
    includes: [
      "Shot list planning call",
      "Full resolution delivery",
      "Usage rights for web and social",
    ],
  },
  {
    name: "Prints",
    price: "From $85",
    detail: "Archival prints from selected series",
    includes: [
      "Museum-grade paper options",
      "Signed and edition-noted",
      "Shipped flat or rolled",
    ],
  },
]
