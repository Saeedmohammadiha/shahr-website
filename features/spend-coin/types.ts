export type FestivalCategory = "campaigns" | "contests" | "raffles";

export type FestivalStatus = "active" | "ended" | "upcoming";

export type OfferKind = "charity" | "discount" | "festival";

export interface SpendOffer {
  amount: string;
  date?: string;
  description?: string;
  id: string;
  image: string;
  status?: FestivalStatus;
  title: string;
}

export interface WalletProvider {
  icon: string;
  iconClass: string;
  name: string;
}
