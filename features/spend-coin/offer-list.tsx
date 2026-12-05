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
      className={"snap-x snap-proximity overflow-x-auto overscroll-x-contain rounded-[1.625rem] pb-3 [scrollbar-color:#835653_transparent] focus-visible:-outline-offset-2"}
      data-horizontal-scroll={""}
      role={"region"}
      tabIndex={0}
    >
      <ul className={"flex gap-4 p-px md:gap-[1.875rem]"}>
        {
          offers.map((offer) => {
            return <OfferCard key={offer.id} kind={kind} offer={offer} />;
          })
        }
      </ul>
    </div>
  );
}
