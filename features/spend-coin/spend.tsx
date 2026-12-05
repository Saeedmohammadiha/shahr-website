import {
  SpendOffers,
} from "./spend-offers";
import {
  WalletConversion,
} from "./wallet-conversion";

export function SpendContent() {
  return (
    <>
      <WalletConversion />
      <SpendOffers />
    </>
  );
}
