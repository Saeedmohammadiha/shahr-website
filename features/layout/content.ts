export const navigationItems = [
  {
    id: "earn",
    label: "کسب سیتی کوین",
  },
  {
    id: "spend",
    label: "خرج سیتی کوین",
  },
  {
    id: "gallery",
    label: "تصاویر",
  },
  {
    id: "news",
    label: "خبرها",
  },
  {
    id: "other",
    label: "سایر",
  },
] as const;

export const sections = navigationItems.filter((item) => {
  return item.id !== "gallery";
});

export type SectionId = (typeof sections)[number]["id"];
