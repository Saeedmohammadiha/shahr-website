import {
  type ReactNode,
} from "react";
import {
  site,
} from "../../app/site";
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
  const Card = site.appUrl ? "a" : "div";

  return (
    <li>
      <Card
        className={"grid min-h-50 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr_auto] items-start gap-x-3 gap-y-4 rounded-3xl bg-white/[0.085] px-3 py-4 text-xs leading-[1.45] min-[375px]:min-h-40 [&:any-link]:cursor-pointer"}
        href={site.appUrl}
      >
        <span className={"grid size-7 place-items-center rounded-full bg-white/5"}>{number}</span>
        <Typography as={"p"}>{title}</Typography>
        <Typography as={"p"} className={"col-start-2"}>{calculation}</Typography>
        <div className={"col-span-full flex flex-wrap gap-x-4 gap-y-2"}>{limits}</div>
      </Card>
    </li>
  );
}
