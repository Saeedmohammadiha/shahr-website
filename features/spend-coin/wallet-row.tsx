import Image from "next/image";
import {
  site,
} from "../../app/site";
import {
  Button, buttonStyles,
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
  const actionLabel = `${walletConversionTitle} در ${provider.name}`;
  const actionContent = (
    <>
      <span className={"text-center min-[601px]:text-start"}>{walletConversionTitle}</span>
      <span className={"grid size-8 shrink-0 place-items-center rounded-full bg-[#da2233] md:size-10"}>
        <Image alt={""} height={20} src={"/shahr/wallet/arrow.svg"} width={20} />
      </span>
    </>
  );

  return (
    <li className={"border-gradient flex flex-col items-center gap-x-3 gap-y-1 rounded-3xl bg-white/[0.085] p-2 min-[601px]:flex-row min-[601px]:justify-between sm:rounded-full md:p-1"}>
      <div className={"flex items-center gap-2 text-center text-sm leading-8 min-[601px]:text-start md:text-lg"}>
        <Image
          alt={""}
          className={`shrink-0 rounded-full ${provider.iconClass}`}
          height={52}
          src={provider.icon}
          width={52}
        />
        <span>{provider.name}</span>
      </div>
      {
        site.appUrl
          ? <a aria-label={actionLabel} className={`${buttonStyles.walletConversion} cursor-pointer after:absolute after:inset-0`} href={site.appUrl}>{actionContent}</a>
          : <Button aria-label={actionLabel} className={"cursor-not-allowed"} disabled variant={"walletConversion"}>{actionContent}</Button>
      }
    </li>
  );
}
