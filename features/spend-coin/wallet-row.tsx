import Image from "next/image";
import {
  Button,
} from "../../components/primitives/button";
import {
  walletConversionTitle,
} from "./content";
import {
  type WalletProvider,
} from "./types";

export function WalletRow({
  provider,
}: {
  provider: WalletProvider;
}) {
  return (
    <li className={"border-gradient flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-3xl bg-white/[0.085] p-2 sm:flex-nowrap sm:rounded-full md:p-1"}>
      <div className={"flex items-center gap-2 text-sm leading-8 md:text-lg"}>
        <Image
          alt={""}
          className={`shrink-0 rounded-full ${provider.iconClass}`}
          height={52}
          src={provider.icon}
          width={52}
        />
        <span>{provider.name}</span>
      </div>
      <Button
        aria-label={`${walletConversionTitle} در ${provider.name}`}
        className={"ms-auto cursor-pointer"}
        disabled
        variant={"walletConversion"}
      >
        {walletConversionTitle}
        <span className={"grid size-8 shrink-0 place-items-center rounded-full bg-[#da2233] md:size-10"}>
          <Image alt={""} height={20} src={"/shahr/wallet/arrow.svg"} width={20} />
        </span>
      </Button>
    </li>
  );
}
