import "server-only";
import {
  activityGroups,
} from "./fixtures";
import {
  type ActivityGroupData,
} from "./types";

export function getEarnActivities(): Promise<readonly ActivityGroupData[]> {
  return Promise.resolve(activityGroups);
}
