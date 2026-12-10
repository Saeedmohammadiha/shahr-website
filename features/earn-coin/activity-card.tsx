import {
  type ReactNode,
} from "react";
import {
  Typography,
} from "../../components/primitives/typography";

interface ActivityCardProps {
  calculation: string;
  limits: ReactNode;
  number: string;
  title: string;
}

export function ActivityCard({
  calculation, limits, number, title,
}: ActivityCardProps) {
  return (
    <li className={"grid min-h-[117px] grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-3 rounded-3xl bg-[#d9d9d91a] px-3 py-4 text-xs leading-[normal]"}>
      <span className={"grid size-7 place-items-center rounded-full bg-white/5 font-bold"}>{number}</span>
      <div className={"grid min-w-0 gap-[17px]"}>
        <Typography as={"p"}>{calculation}</Typography>
        <Typography as={"p"} className={"font-medium"}>{title}</Typography>
      </div>
      <dl className={"grid justify-items-stretch gap-1 text-center text-[10px]/3 text-white/80"}>{limits}</dl>
    </li>
  );
}
