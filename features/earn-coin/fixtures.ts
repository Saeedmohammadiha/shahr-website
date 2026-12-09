import {
  accountActivities, transactionActivities,
} from "./banking-activities";
import {
  nonBankingActivities,
} from "./non-banking-activities";
import {
  type ActivityGroupData,
} from "./types";

export const activityGroups: readonly ActivityGroupData[] = [
  {
    activities: accountActivities,
    collapsible: true,
    first: 1,
    id: "banking",
    title: "خدمات بانکی",
  },
  {
    activities: transactionActivities,
    collapsible: true,
    first: accountActivities.length + 1,
    id: "other-banking",
    title: "سایر خدمات بانکی",
  },
  {
    activities: nonBankingActivities,
    collapsible: true,
    first: 1,
    id: "non-banking",
    title: "فعالیت‌های غیر بانکی",
  },
];
