export interface ActivityData {
  annualLimit: number;
  calculation: string;
  monthlyLimit: number;
  title: string;
}

export interface ActivityGroupData {
  activities: readonly ActivityData[];
  collapsible: boolean;
  first: number;
  id: string;
  title: string;
}
