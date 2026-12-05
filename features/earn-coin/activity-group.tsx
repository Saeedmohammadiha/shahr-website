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
  type ActivityData, type ActivityGroupData,
} from "./types";

export function ActivityGroup({
  group, intro, sample,
}: {
  group: ActivityGroupData;
  intro?: ReactNode;
  sample: ActivityData;
}) {
  const numbers = Array.from({
    length: group.count,
  }, (_, index) => {
    return group.first + index;
  });
  const titleId = `${group.id}-title`;

  return (
    <section aria-labelledby={titleId} className={"landing-part"}>
      {intro}
      <Typography as={"h3"} className={"mb-5 text-accent md:mb-3"} id={titleId} variant={"subheading"}>
        {group.title}
      </Typography>
      <div className={"md:hidden"}>
        <ActivityCards numbers={group.collapsible ? numbers.slice(0, 3) : numbers} sample={sample} />
        {
          group.collapsible && (
            <details className={"group/activities mt-4"}>
              <summary className={"flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 rounded-xl bg-[#382323] font-bold text-accent group-open/activities:mb-4 [&::-webkit-details-marker]:hidden"}>
                <span className={"group-open/activities:hidden"}>{"بیشتر"}</span>
                <span className={"hidden group-open/activities:inline"}>{"کمتر"}</span>
                <Image alt={""} className={"group-open/activities:rotate-180"} height={20} src={"/shahr/more-arrow.svg"} width={20} />
              </summary>
              <ActivityCards numbers={numbers.slice(3)} sample={sample} />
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
            <th scope={"col"}>{"سقف ماهیانه"}</th>
          </tr>
        </thead>
        <tbody>
          {
            numbers.map((number) => {
              return (
                <tr key={number}>
                  <th className={"w-14 text-center"} scope={"row"}>{persianNumber.format(number)}</th>
                  <td className={"pe-3"}><ActivityCell>{sample.title}</ActivityCell></td>
                  <td className={"w-[21%] pe-3 text-center"}><ActivityCell>{sample.calculation}</ActivityCell></td>
                  <td className={"w-21"}><CoinBadge amount={sample.monthlyLimit} /></td>
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </section>
  );
}
