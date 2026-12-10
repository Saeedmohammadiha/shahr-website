import {
  festivalStatuses,
} from "./content";
import {
  type SpendOffer,
} from "./types";

const statusStyles = {
  active: "bg-[#78db601a] text-[#78db60]",
  ended: "bg-[#aaaaaa1a] text-[#b1b1b1]",
  upcoming: "bg-[#b877ff33] text-[#d3b1fa]",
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
    <span className={`w-fit shrink-0 rounded-full px-3 text-xs/7 font-medium ${statusStyles[status]}`}>
      {festivalStatuses[status]}
    </span>
  );
}
