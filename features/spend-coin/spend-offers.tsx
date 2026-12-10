import {
  Tabs,
} from "../../components/primitives/tabs";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  getCharityOffers, getDiscountOffers, getFestivalOffers,
} from "./data";
import {
  OfferList,
} from "./offer-list";
import {
  OfferSection,
} from "./offer-section";
import {
  type FestivalCategory,
} from "./types";

const festivalTabs: readonly {
  label: string;
  value: FestivalCategory;
}[] = [
  {
    label: "قرعه کشی‌ها",
    value: "raffles",
  },
  {
    label: "مسابقات",
    value: "contests",
  },
  {
    label: "کمپین‌ها",
    value: "campaigns",
  },
];

export async function SpendOffers() {
  const [
    charityOffers,
    discountOffers,
    festivalOffers,
  ] = await Promise.all([
    getCharityOffers(),
    getDiscountOffers(),
    getFestivalOffers(),
  ]);
  const emptyFestival = (
    <Typography as={"p"} className={"py-8 text-white/75"}>
      {"محتوایی برای نمایش وجود ندارد."}
    </Typography>
  );

  return (
    <>
      <OfferSection compact description={"قرعه‌کشی‌ها، مسابقات و کمپین‌های باشگاه را در این بخش ببینید."} id={"spend-festivals"} title={"جشنواره‌ها"}>
        <Tabs
          defaultValue={"raffles"}
          keepMounted
          label={"نوع جشنواره"}
          listClassName={"max-w-164 grid-cols-3 rounded-full max-md:[&>button]:min-h-9 max-md:[&>button]:px-1 max-md:[&>button:not([data-active])]:text-[#bababa] max-md:[&>button[data-active]]:font-bold"}
          sections={
            festivalTabs.map(({
              label, value,
            }) => {
              const offers = festivalOffers[value];

              return {
                content: offers.length ? <OfferList kind={"festival"} label={label} offers={offers} /> : emptyFestival,
                label,
                value,
              };
            })
          }
        />
      </OfferSection>
      <OfferSection description={"تخفیف‌ها و تعداد سیتی کوین لازم برای هر پیشنهاد را ببینید."} id={"spend-discounts"} title={"تخفیف‌ها"}>
        <OfferList kind={"discount"} label={"تخفیف‌ها"} offers={discountOffers} />
      </OfferSection>
      <OfferSection description={"طرح‌های نیکوکاری باشگاه و تعداد سیتی کوین لازم برای مشارکت را ببینید."} id={"spend-charity"} title={"نیکوکاری"}>
        <OfferList kind={"charity"} label={"طرح‌های نیکوکاری"} offers={charityOffers} />
      </OfferSection>
    </>
  );
}
