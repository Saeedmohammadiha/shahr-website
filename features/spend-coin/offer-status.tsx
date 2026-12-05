import {
  festivalStatuses,
} from "./content";
import {
  type SpendOffer,
} from "./types";

const statusStyles = {
  active: "bg-[#203c30] text-[#9bf1b7]",
  ended: "bg-[#49302e] text-[#ffada9]",
  upcoming: "bg-[#493b27] text-[#ffdc8d]",
};

export function OfferStatus({
  status,
}: {
  status: SpendOffer["status"];
}) {
  if (!status) {
    return null;
  }

  return (
    <span className={`w-fit shrink-0 rounded-full px-2 text-xs leading-7 ${statusStyles[status]}`}>
      {festivalStatuses[status]}
    </span>
  );
}
