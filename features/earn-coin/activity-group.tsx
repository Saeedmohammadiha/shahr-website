import {
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  CoinBadge,
} from "../../components/coin-badge";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  ActivityCards,
} from "./activity-cards";
import {
  ActivityCell,
} from "./activity-cell";
import {
  persianNumber,
} from "./format";
import {
  type ActivityGroupData,
} from "./types";

export function ActivityGroup({
  group, intro,
}: {
  group: ActivityGroupData;
  intro?: ReactNode;
}) {
  const activities = group.activities.map((activity, index) => {
    return {
      ...activity,
      number: group.first + index,
    };
  });
  const titleId = `${group.id}-title`;

  return (
    <section aria-labelledby={titleId} className={"landing-part"}>
      {intro}
      <Typography as={"h3"} className={"mb-5 text-accent md:mb-3"} id={titleId} variant={"subheading"}>
        {group.title}
      </Typography>
      <div className={"md:hidden"}>
        <ActivityCards activities={group.collapsible ? activities.slice(0, 3) : activities} />
        {
          group.collapsible && (
            <details className={"group/activities mt-4"}>
              <summary className={"flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 rounded-xl bg-[#382323] font-bold text-accent group-open/activities:mb-4 [&::-webkit-details-marker]:hidden"}>
                <span className={"group-open/activities:hidden"}>{"بیشتر"}</span>
                <span className={"hidden group-open/activities:inline"}>{"کمتر"}</span>
                <Image alt={""} className={"group-open/activities:rotate-180"} height={20} src={"/shahr/more-arrow.svg"} width={20} />
              </summary>
              <ActivityCards activities={activities.slice(3)} />
            </details>
          )
        }
      </div>
      <table aria-labelledby={titleId} className={"hidden w-full border-separate border-spacing-y-[0.45rem] text-start text-xs leading-normal md:table"}>
        <thead className={"[&_th]:ps-[1.125rem] [&_th]:pe-2 [&_th]:pb-2 [&_th]:text-start [&_th]:font-normal [&_th]:text-white/82 [&_th:last-child]:px-0 [&_th:last-child]:text-center"}>
          <tr>
            <th scope={"col"}><span className={"sr-only"}>{"شماره"}</span></th>
            <th scope={"col"}>{"عنوان فعالیت"}</th>
            <th scope={"col"}>{"نحوه محاسبه سیتی کوین"}</th>
            <th className={"px-0 text-center!"} scope={"col"}>{"سقف ماهانه"}</th>
            <th scope={"col"}>{"سقف سالانه"}</th>
          </tr>
        </thead>
        <tbody>
          {
            activities.map(({
              annualLimit, calculation, monthlyLimit, number, title,
            }) => {
              return (
                <tr className={"h-21 lg:h-17 xl:h-12"} key={number}>
                  <th className={"w-14 text-center"} scope={"row"}>{persianNumber.format(number)}</th>
                  <ActivityCell>{title}</ActivityCell>
                  <ActivityCell className={"w-[21%] text-center"}>{calculation}</ActivityCell>
                  <ActivityCell limit><CoinBadge amount={persianNumber.format(monthlyLimit)} plain /></ActivityCell>
                  <ActivityCell limit><CoinBadge amount={persianNumber.format(annualLimit)} plain /></ActivityCell>
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </section>
  );
}
