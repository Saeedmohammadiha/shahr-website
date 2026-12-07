import Image from "next/image";
import {
  getSocialLinks,
} from "./social-links-data";

export async function SocialLinksList() {
  const links = await getSocialLinks();

  return (
    <ul className={"grid justify-items-start gap-2"}>
      {
        links.map(({
          icon, label,
        }) => {
          return (
            <li key={icon}>
              <span aria-disabled className={"flex shrink-0 items-center gap-2 rounded-full border border-white/25 bg-[#483532] px-4 py-2 text-sm whitespace-nowrap text-white border-gradient cursor-pointer border-gradient"}>
                <Image alt={""} height={icon === "telegram" ? 16 : 20} src={`/shahr/${icon}.svg`} width={20} />
                {label}
              </span>
            </li>
          );
        })
      }
    </ul>
  );
}
