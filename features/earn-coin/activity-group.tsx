import {
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  CoinBadge,
} from "../../components/coin-badge";
import {
  Collapsible,
} from "../../components/primitives/collapsible";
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
  const previewCount = 3;
  const canExpand = group.collapsible && activities.length > previewCount;

  return (
    <section aria-labelledby={titleId} className={"landing-part"}>
      {intro}
      <Typography as={"h3"} className={"mb-5 text-accent"} id={titleId} variant={"subheading"}>
        {group.title}
      </Typography>
      <div className={"grid gap-4 md:hidden"}>
        <ActivityCards activities={canExpand ? activities.slice(0, previewCount) : activities} />
        {
          canExpand && (
            <Collapsible
              className={"flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-accent/10 py-2 text-lg/[26px] font-bold text-accent data-panel-open:mt-4"}
              collapsedLabel={"بیشتر"}
              expandedLabel={"کمتر"}
              indicator={<Image alt={""} className={"-rotate-90 group-data-panel-open/collapsible:rotate-90"} height={16} src={"/shahr/more-arrow.svg"} width={16} />}
            >
              <ActivityCards activities={activities.slice(previewCount)} />
            </Collapsible>
          )
        }
      </div>
      <table aria-labelledby={titleId} className={"-mx-3 hidden w-[calc(100%+1.5rem)] table-fixed border-separate border-spacing-x-3 border-spacing-y-2 text-start text-xs/7 md:table"}>
        <thead className={"[&_th]:pb-2 [&_th]:text-start [&_th]:font-normal [&_th]:text-white/82"}>
          <tr>
            <th className={"w-11"} scope={"col"}><span className={"sr-only"}>{"شماره"}</span></th>
            <th className={"px-5"} scope={"col"}>{"عنوان فعالیت"}</th>
            <th className={"w-[235px] text-center!"} scope={"col"}>{"نحوه محاسبه سیتی کوین"}</th>
            <th className={"w-24 px-1 whitespace-nowrap"} scope={"col"}>{"سقف ماهانه"}</th>
            <th className={"w-24 px-1 whitespace-nowrap"} scope={"col"}>{"سقف سالانه"}</th>
          </tr>
        </thead>
        <tbody>
          {
            activities.map(({
              annualLimit, calculation, monthlyLimit, number, title,
            }) => {
              return (
                <tr className={"h-8.5"} key={number}>
                  <th className={"text-center text-xl/6 font-bold"} scope={"row"}>{persianNumber.format(number)}</th>
                  <ActivityCell>{title}</ActivityCell>
                  <ActivityCell className={"text-center"}>{calculation}</ActivityCell>
                  <td className={"align-middle leading-none"}><CoinBadge activity amount={persianNumber.format(monthlyLimit)} /></td>
                  <td className={"align-middle leading-none"}><CoinBadge activity amount={persianNumber.format(annualLimit)} /></td>
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </section>
  );
}
