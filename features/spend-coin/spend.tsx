import Image from "next/image";
import {
  Button,
} from "../../components/primitives/button";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  walletConversionDescription, walletConversionTitle, walletProviders,
} from "./content";

export function SpendContent() {
  return (
    <div className={"landing-part landing-width pt-3 pb-8 md:pt-[0.8125rem]"}>
      <Typography as={"h2"} className={"md:text-[2rem]"} variant={"heading"}>
        {walletConversionTitle}
      </Typography>
      <Typography as={"p"} className={"mt-4 text-sm leading-6 md:text-lg md:leading-8"}>
        {walletConversionDescription}
      </Typography>
      <ul className={"mx-auto mt-8 grid max-w-[45.875rem] gap-3 md:mt-[5.625rem] lg:translate-x-3.5"}>
        {
          walletProviders.map((provider) => {
            return <WalletRow key={provider.name} provider={provider} />;
          })
        }
      </ul>
    </div>
  );
}

function WalletRow({
  provider,
}: {
  provider: (typeof walletProviders)[number];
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
        className={"ms-auto"}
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
