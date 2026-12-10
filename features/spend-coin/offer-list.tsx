import {
  OfferCard,
} from "./offer-card";
import {
  type OfferKind, type SpendOffer,
} from "./types";

export function OfferList({
  kind, label, offers,
}: {
  kind: OfferKind;
  label: string;
  offers: readonly SpendOffer[];
}) {
  return (
    <div
      aria-label={label}
      className={"-me-5 snap-x snap-proximity overflow-x-auto overscroll-x-contain pb-3 focus-visible:-outline-offset-2 md:-me-[max(1.25rem,calc((100vw-72.375rem)/2))]"}
      data-horizontal-scroll={""}
      role={"region"}
      tabIndex={0}
    >
      <ul className={"flex gap-5 md:gap-[1.875rem]"}>
        {
          offers.map((offer) => {
            return <OfferCard key={offer.id} kind={kind} offer={offer} />;
          })
        }
      </ul>
    </div>
  );
}
