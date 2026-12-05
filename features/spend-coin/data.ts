import "server-only";
import {
  charityOffers, discountOffers, festivalOffers, walletProviders,
} from "./fixtures";
import {
  type FestivalCategory, type SpendOffer, type WalletProvider,
} from "./types";

export function getCharityOffers(): Promise<readonly SpendOffer[]> {
  return Promise.resolve(charityOffers);
}

export function getDiscountOffers(): Promise<readonly SpendOffer[]> {
  return Promise.resolve(discountOffers);
}

export function getFestivalOffers(): Promise<Record<FestivalCategory, readonly SpendOffer[]>> {
  return Promise.resolve(festivalOffers);
}

export function getWalletProviders(): Promise<readonly WalletProvider[]> {
  return Promise.resolve(walletProviders);
}
