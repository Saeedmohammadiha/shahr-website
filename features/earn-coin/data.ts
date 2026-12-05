import "server-only";
import {
  activityGroups, activitySample,
} from "./fixtures";
import {
  type ActivityData, type ActivityGroupData,
} from "./types";

export function getEarnActivities(): Promise<{
  groups: readonly ActivityGroupData[];
  sample: ActivityData;
}> {
  return Promise.resolve({
    groups: activityGroups,
    sample: activitySample,
  });
}
