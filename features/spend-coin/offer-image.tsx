import Image from "next/image";
import {
  type SpendOffer,
} from "./types";

export function OfferImage({
  offer,
}: {
  offer: SpendOffer;
}) {
  return (
    <Image
      alt={""}
      className={"aspect-[254/144] w-full rounded-[1.25rem] object-cover"}
      height={144}
      src={offer.image}
      width={254}
    />
  );
}
