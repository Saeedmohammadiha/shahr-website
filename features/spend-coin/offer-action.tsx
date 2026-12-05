import Image from "next/image";
import {
  Button,
} from "../../components/primitives/button";
import {
  Dialog,
} from "../../components/primitives/dialog";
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

const offerActions = {
  charity: "مشارکت در نیکوکاری",
  discount: "دریافت تخفیف",
  festival: "مشاهده جزئیات",
};

export function OfferAction({
  kind, offer,
}: {
  kind: OfferKind;
  offer: SpendOffer;
}) {
  const button = (
    <Button
      aria-label={`${offerActions[kind]}: ${offer.title}`}
      className={"enabled:cursor-pointer enabled:hover:bg-[#a0313b]/40"}
      disabled={kind !== "festival"}
      variant={"spendOffer"}
    >
      {offerActions[kind]}
      <Image alt={""} height={16} src={"/shahr/more-arrow.svg"} width={16} />
    </Button>
  );

  if (kind !== "festival") {
    return button;
  }

  return (
    <Dialog closeLabel={"بستن"} title={offer.title} trigger={button}>
      <OfferImage offer={offer} />
      <OfferStatus status={offer.status} />
      <OfferFacts offer={offer} />
    </Dialog>
  );
}
