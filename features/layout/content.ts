export const sections = [
  {
    id: "earn",
    label: "کسب سیتی کوین",
  },
  {
    id: "spend",
    label: "خرج سیتی کوین",
  },
  {
    id: "other",
    label: "سایر",
  },
] as const;

export type SectionId = (typeof sections)[number]["id"];
