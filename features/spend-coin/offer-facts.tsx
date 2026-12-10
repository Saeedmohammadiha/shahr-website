import {
  CoinBadge,
} from "../../components/coin-badge";
import {
  type SpendOffer,
} from "./types";

export function OfferFacts({
  offer,
}: {
  offer: SpendOffer;
}) {
  return (
    <dl className={"mt-auto grid text-sm/8"}>
      {
        offer.date && (
          <div className={"flex items-center justify-between gap-2"}>
            <dt className={"font-light"}>{"تاریخ:"}</dt>
            <dd>{offer.date}</dd>
          </div>
        )
      }
      <div className={"flex items-center justify-between gap-2"}>
        <dt className={"font-light"}>{"سیتی کوین مورد نیاز:"}</dt>
        <dd><CoinBadge amount={offer.amount} /></dd>
      </div>
    </dl>
  );
}
