interface SocialLink {
  icon: string;
  label: string;
}

const links: readonly SocialLink[] = [
  {
    icon: "instagram",
    label: "اینستاگرام",
  },
  {
    icon: "telegram",
    label: "تلگرام",
  },
  {
    icon: "whatsapp",
    label: "واتس‌اپ",
  },
  {
    icon: "bale",
    label: "بله",
  },
  {
    icon: "rubika",
    label: "روبیکا",
  },
];

export function getSocialLinks(): Promise<readonly SocialLink[]> {
  return Promise.resolve(links);
}
