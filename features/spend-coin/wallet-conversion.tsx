import {
  Typography,
} from "../../components/primitives/typography";
import {
  walletConversionDescription, walletConversionTitle,
} from "./content";
import {
  getWalletProviders,
} from "./data";
import {
  WalletRow,
} from "./wallet-row";

export async function WalletConversion() {
  const walletProviders = await getWalletProviders();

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
