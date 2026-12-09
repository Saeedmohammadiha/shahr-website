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
                    <span className={"inline-flex items-center gap-1.5"}>
                      {"سقف ماهانه"}
                      <CoinBadge amount={persianNumber.format(monthlyLimit)} iconSrc={iconSrc} />
                    </span>
                    <span className={"inline-flex items-center gap-1.5"}>
                      {"سقف سالانه"}
                      <CoinBadge amount={persianNumber.format(annualLimit)} />
                    </span>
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
