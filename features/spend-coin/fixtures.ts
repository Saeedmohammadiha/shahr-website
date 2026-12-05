import {
  type FestivalCategory, type FestivalStatus, type SpendOffer, type WalletProvider,
} from "./types";

export const walletProviders: readonly WalletProvider[] = [
  {
    icon: "/shahr/wallet/asan-pardakht.svg",
    iconClass: "size-8 bg-black/40 object-contain p-[0.3125rem] md:size-13 md:p-2.5",
    name: "اپلیکیشن آسان پرداخت",
  },
  {
    icon: "/shahr/wallet/smartiz.jpg",
    iconClass: "size-8 bg-white p-[0.3125rem] md:size-13 md:p-2.5",
    name: "اپلیکیشن اسمارتیز",
  },
  {
    icon: "/shahr/wallet/digishahr.png",
    iconClass: "size-8 object-cover md:size-13",
    name: "اپلیکیشن دیجی شهر",
  },
];

const festivalArtwork = {
  active: "/shahr/spend/raffle-gold.png",
  ended: "/shahr/spend/raffle-gift.png",
  upcoming: "/shahr/spend/raffle-trophy.png",
};

const festivalCards = [
  [
    "131445",
    "۲۴۰",
    "ended",
  ],
  [
    "131271",
    "۳۶۰",
    "upcoming",
  ],
  [
    "131097",
    "۱۸۰",
    "active",
  ],
  [
    "130923",
    "۱۸۰",
    "active",
  ],
  [
    "130749",
    "۱۸۰",
    "active",
  ],
  [
    "130575",
    "۱۸۰",
    "active",
  ],
  [
    "130401",
    "۱۸۰",
    "active",
  ],
  [
    "130227",
    "۴۴۰",
    "active",
  ],
] as const satisfies readonly (readonly [string, string, FestivalStatus])[];

const raffleOffers: readonly SpendOffer[] = festivalCards.map(([
  id,
  amount,
  status,
]) => {
  return {
    amount,
    date: "از ۲۴ تیر تا ۵ مرداد",
    id,
    image: festivalArtwork[status],
    status,
    title: "قرعه کشی غدیر",
  };
});

export const discountOffers: readonly SpendOffer[] = [
  [
    "134063",
    "٪۲۰ تخفیف درخواست خودرو",
  ],
  [
    "133895",
    "٪۲۰ تخفیف خرید کالا از دیجی‌کالا",
  ],
  [
    "133727",
    "٪۲۰ تخفیف درخواست خودرو",
  ],
  [
    "133559",
    "٪۲۰ تخفیف درخواست خودرو",
  ],
  [
    "133391",
    "٪۲۰ تخفیف درخواست خودرو",
  ],
  [
    "133223",
    "٪۲۰ تخفیف درخواست خودرو",
  ],
].map(([
  id,
  title,
]) => {
  return {
    amount: "۲۴۰",
    id,
    image: id === "133895" ? "/shahr/spend/discount-digikala.png" : "/shahr/spend/discount-car.png",
    title,
  };
});

const charityArtwork: Record<string, string> = {
  136005: "/shahr/spend/charity-ali-akbar.png",
  136172: "/shahr/spend/charity-eltiam.png",
  136339: "/shahr/spend/charity-ali-asghar.png",
  136506: "/shahr/spend/charity-mahak.png",
};

export const charityOffers: readonly SpendOffer[] = [
  [
    "136506",
    "خیریه محک",
  ],
  [
    "136339",
    "خیریه کودکان علی اصغر",
  ],
  [
    "136172",
    "خیریه کمک به اتیام",
  ],
  [
    "136005",
    "خیریه علی اکبر",
  ],
  [
    "135838",
    "خیریه علی اکبر",
  ],
].map(([
  id,
  title,
]) => {
  return {
    amount: "۲۴۰",
    id,
    image: charityArtwork[id === "135838" ? "136005" : id],
    title,
  };
});

export const festivalOffers: Record<FestivalCategory, readonly SpendOffer[]> = {
  campaigns: [],
  contests: [],
  raffles: raffleOffers,
};
