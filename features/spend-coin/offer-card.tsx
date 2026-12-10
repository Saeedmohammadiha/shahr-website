import {
  site,
} from "../../app/site";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  OfferAction,
} from "./offer-action";
import {
  OfferFacts,
} from "./offer-facts";
import {
  OfferImage,
} from "./offer-image";
import {
  OfferStatus,
} from "./offer-status";
import {
  type OfferKind, type SpendOffer,
} from "./types";

export function OfferCard({
  kind, offer,
}: {
  kind: OfferKind;
  offer: SpendOffer;
}) {
  return (
    <li className={"group/offer relative flex min-h-82.5 w-[min(16.625rem,85%)] shrink-0 snap-start flex-col rounded-[2rem] bg-card p-1.5 md:hover:bg-[#434343]"}>
      <OfferImage offer={offer} />
      <div className={"flex flex-1 flex-col gap-3 px-1.5 pt-3 pb-1 text-sm/8"}>
        <div className={"flex items-start justify-between gap-2"}>
          <Typography as={"h3"} className={"text-base/8 font-medium"}>
            {
              kind === "festival" && site.appUrl
                ? <a className={"cursor-pointer after:absolute after:inset-0"} href={site.appUrl}>{offer.title}</a>
                : offer.title
            }
          </Typography>
          <OfferStatus status={offer.status} />
        </div>
        {offer.description && <Typography as={"p"} className={"text-white/75"}>{offer.description}</Typography>}
        <OfferFacts offer={offer} />
        <OfferAction kind={kind} offer={offer} />
      </div>
    </li>
  );
}
