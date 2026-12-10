import Image from "next/image";
import {
  Button,
} from "../../components/primitives/button";
import {
  PopoverTrigger,
} from "../../components/primitives/popover";

export function SocialLinksTrigger() {
  return (
    <PopoverTrigger
      aria-label={"پیوندها"}
      className={"group/social border-gradient min-w-25 border-white/25! bg-[#505050]/50! px-4 backdrop-blur-[5px] data-popup-open:size-12 data-popup-open:min-w-0 data-popup-open:bg-white! data-popup-open:px-0 data-popup-open:text-black"}
      render={<Button className={"cursor-pointer"} variant={"secondary"} />}
    >
      <span className={"group-data-popup-open/social:hidden"}>{"پیوندها"}</span>
      <span aria-hidden className={"hidden group-data-popup-open/social:block"}>
        <Image alt={""} height={24} src={"/shahr/cross.svg"} width={24} />
      </span>
    </PopoverTrigger>
  );
}
