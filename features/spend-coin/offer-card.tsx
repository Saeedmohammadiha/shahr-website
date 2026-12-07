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
    <li className={"group/offer border-gradient flex w-[min(16.625rem,85%)] shrink-0 snap-start flex-col rounded-[1.625rem] bg-white/8 p-1.5"}>
      <OfferImage offer={offer} />
      <div className={"flex flex-1 flex-col gap-2 p-1.5 pt-3 text-sm leading-6"}>
        <div className={"flex items-start justify-between gap-2"}>
          <Typography as={"h3"} className={"text-base font-bold"}>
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
