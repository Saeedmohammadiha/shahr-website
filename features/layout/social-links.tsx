import Image from "next/image";
import {
  Button,
} from "../../components/primitives/button";
import {
  PopoverPopup, PopoverPortal, PopoverPositioner, PopoverRoot, PopoverTitle, PopoverTrigger,
} from "../../components/primitives/popover";

const links = [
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

export function SocialLinks() {
  return (
    <PopoverRoot>
      <SocialLinksTrigger />
      <PopoverPortal>
        <PopoverPositioner className={"z-30"} sideOffset={10}>
          <PopoverPopup initialFocus={false}>
            <PopoverTitle className={"sr-only"}>{"پیوندها"}</PopoverTitle>
            <SocialLinksList />
          </PopoverPopup>
        </PopoverPositioner>
      </PopoverPortal>
    </PopoverRoot>
  );
}

function SocialLinksList() {
  return (
    <ul className={"grid justify-items-start gap-2"}>
      {
        links.map(({
          icon, label,
        }) => {
          return (
            <li key={icon}>
              <span aria-disabled className={"flex shrink-0 items-center gap-2 rounded-full border border-white/25 bg-[#483532] px-4 py-2 text-sm whitespace-nowrap text-white"}>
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

function SocialLinksTrigger() {
  return (
    <PopoverTrigger
      aria-label={"پیوندها"}
      className={"group/social border-gradient min-w-25 border-transparent! px-4 data-popup-open:bg-white data-popup-open:text-black"}
      render={<Button variant={"secondary"} />}
    >
      <span className={"group-data-popup-open/social:hidden"}>{"پیوندها"}</span>
      <span aria-hidden className={"hidden group-data-popup-open/social:block"}>
        <Image alt={""} height={24} src={"/shahr/cross.svg"} width={24} />
      </span>
    </PopoverTrigger>
  );
}
