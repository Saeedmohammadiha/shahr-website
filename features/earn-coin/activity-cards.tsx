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
  numbers, sample,
}: {
  numbers: number[];
  sample: ActivityData;
}) {
  return (
    <ol className={"grid gap-4"}>
      {
        numbers.map((number) => {
          const iconSrc = number === 2 ? "/shahr/coin-card-two.svg" : number === 3 ? "/shahr/coin-card-three.svg" : undefined;

          return (
            <ActivityCard
              calculation={sample.calculation}
              key={number}
              limit={<CoinBadge amount={sample.monthlyLimit} iconSrc={iconSrc} />}
              number={persianNumber.format(number)}
              title={sample.title}
            />
          );
        })
      }
    </ol>
  );
}
