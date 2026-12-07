import Image from "next/image";
import {
  site,
} from "../../app/site";
import {
  Button, buttonStyles,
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

const offerHover = "group-hover/offer:bg-[#a0313b]/40";

export function OfferAction({
  kind, offer,
}: {
  kind: OfferKind;
  offer: SpendOffer;
}) {
  const label = `${offerActions[kind]}: ${offer.title}`;
  const content = (
    <>
      {offerActions[kind]}
      <Image alt={""} height={16} src={"/shahr/more-arrow.svg"} width={16} />
    </>
  );

  if (kind !== "festival") {
    return site.appUrl
      ? <a aria-label={label} className={`${buttonStyles.spendOffer} ${offerHover} cursor-pointer after:absolute after:inset-0`} href={site.appUrl}>{content}</a>
      : <Button aria-label={label} className={"cursor-not-allowed"} disabled variant={"spendOffer"}>{content}</Button>;
  }

  const button = (
    <Button aria-label={label} className={`relative z-10 cursor-pointer ${offerHover}`} variant={"spendOffer"}>
      {content}
    </Button>
  );

  return (
    <Dialog closeLabel={"بستن"} title={offer.title} trigger={button}>
      <OfferImage offer={offer} />
      <OfferStatus status={offer.status} />
      <OfferFacts offer={offer} />
    </Dialog>
  );
}
