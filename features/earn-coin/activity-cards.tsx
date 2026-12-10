import {
  CoinBadge,
} from "../../components/coin-badge";
import {
  ActivityCard,
} from "./activity-card";
import {
  persianNumber,
} from "./format";
import {
  type ActivityData,
} from "./types";

export function ActivityCards({
  activities,
}: {
  activities: readonly ({
    number: number;
  } & ActivityData)[];
}) {
  return (
    <ol className={"grid gap-4"} start={activities[0]?.number}>
      {
        activities.map(({
          annualLimit, calculation, monthlyLimit, number, title,
        }) => {
          const iconSrc = number === 2 ? "/shahr/coin-card-two.svg" : number === 3 ? "/shahr/coin-card-three.svg" : undefined;

          return (
            <ActivityCard
              calculation={calculation}
              key={number}
              limits={
                (
                  <>
                    <div className={"flex flex-col-reverse"}>
                      <dt>{"سقف ماهانه"}</dt>
                      <dd><CoinBadge activity amount={persianNumber.format(monthlyLimit)} iconSrc={iconSrc} /></dd>
                    </div>
                    <div className={"flex flex-col-reverse"}>
                      <dt>{"سقف سالانه"}</dt>
                      <dd><CoinBadge activity amount={persianNumber.format(annualLimit)} /></dd>
                    </div>
                  </>
                )
              }
              number={persianNumber.format(number)}
              title={title}
            />
          );
        })
      }
    </ol>
  );
}
