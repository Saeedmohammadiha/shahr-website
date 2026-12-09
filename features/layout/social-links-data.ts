interface SocialLink {
  href: string;
  icon?: string;
  label: string;
}

const links: readonly SocialLink[] = [
  {
    href: "https://www.instagram.com/shahrbankofficial",
    icon: "instagram",
    label: "اینستاگرام",
  },
  {
    href: "https://t.me/shahrbankofficial",
    icon: "telegram",
    label: "تلگرام",
  },
  {
    href: "https://ble.ir/shahrbank1387",
    icon: "bale",
    label: "بله",
  },
  {
    href: "https://eitaa.com/shahrbank_1387",
    label: "ایتا",
  },
  {
    href: "https://rubika.ir/shahrbank",
    icon: "rubika",
    label: "روبیکا",
  },
];

export function getSocialLinks(): Promise<readonly SocialLink[]> {
  return Promise.resolve(links);
}
