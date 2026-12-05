import {
  type ReactNode,
} from "react";
import {
  Typography,
} from "../../components/primitives/typography";

interface ActivityCardProps {
  calculation: string;
  limit: ReactNode;
  number: string;
  title: string;
}

export function ActivityCard({
  calculation, limit, number, title,
}: ActivityCardProps) {
  return (
    <li className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-4 rounded-3xl bg-white/[0.085] px-3 py-4 text-xs leading-[1.45]"}>
      <span className={"grid size-7 place-items-center rounded-full bg-white/5"}>{number}</span>
      <Typography as={"p"}>{title}</Typography>
      <span className={"justify-self-end"}>{limit}</span>
      <Typography as={"p"} className={"col-start-2 -col-end-1"}>{calculation}</Typography>
    </li>
  );
}
