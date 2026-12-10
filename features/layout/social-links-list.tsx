import Image from "next/image";
import {
  getSocialLinks,
} from "./social-links-data";

export async function SocialLinksList() {
  const links = await getSocialLinks();

  return (
    <ul className={"grid justify-items-start gap-3"}>
      {
        links.map(({
          href, icon, label,
        }) => {
          return (
            <li key={href}>
              <a
                className={"border-gradient flex shrink-0 items-center gap-2 rounded-full border min-h-12 border-white/25 bg-[#505050]/60 px-4 text-sm/normal whitespace-nowrap text-white backdrop-blur-[5px]"}
                href={href}
                rel={"noopener noreferrer"}
                target={"_blank"}
              >
                <span aria-hidden className={"grid size-5 place-items-center"}>
                  {icon && <Image alt={""} height={icon === "telegram" ? 16 : 20} src={`/shahr/${icon}.svg`} width={20} />}
                </span>
                {label}
              </a>
            </li>
          );
        })
      }
    </ul>
  );
}
