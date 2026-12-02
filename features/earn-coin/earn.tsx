import {
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  ActivityCard,
} from "../../components/activity-card";
import {
  CoinBadge,
} from "../../components/coin-badge";
import {
  Button,
} from "../../components/primitives/button";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  activityGroups, activitySample, persianNumber,
} from "./content";

export function EarnContent() {
  const intro = (
    <div className={"mb-8"}>
      <Typography as={"h2"} variant={"heading"}>
        {"با فعالیت‌های بانکی و غیربانکی، سیتی کوین جمع کن!"}
      </Typography>
      <Typography as={"p"} className={"mt-5"} variant={"lead"}>
        {"اعضای محترم باشگاه می‌توانند با انجام فعالیت‌های بانکی و غیربانکی، با استفاده از کارت‌ها و حساب‌های بانک شهر یا کارت‌های عضو شتاب که در پروفایل کاربری خود معرفی کرده‌اند، سیتی‌کوین کسب نموده و از مزایای ارزشمند باشگاه بهره‌مند شوند. «سیتی‌کوین» مربوط به هر یک از خدمات بانکی به شرح جدول زیر است."}
      </Typography>
    </div>
  );

  return (
    <>
      <div className={"landing-width relative flex min-h-[max(42rem,var(--panel-height))] flex-col items-center pb-10 text-center md:min-h-[max(34rem,var(--panel-height))] md:items-start md:text-right"}>
        <div className={"hero-art-mask relative mt-5 aspect-1522/1033 w-[min(120%,32rem)] md:absolute md:top-[clamp(3rem,8.25vh,4.375rem)] md:left-[clamp(-5.75rem,-6.4vw,-2rem)] md:mt-0 md:w-[min(58vw,51.875rem)]"}>
          <Image
            alt={""}
            className={"absolute inset-0 size-full object-contain"}
            height={1033}
            preload
            sizes={"(min-width: 48rem) min(58vw, 51.875rem), min(calc(120vw - 3rem), 32rem)"}
            src={"/shahr/hero.webp"}
            width={1522}
          />
        </div>
        <div className={"relative mt-17 grid justify-items-center md:mt-0 md:w-[58%] md:justify-items-start md:pt-[0.1rem]"}>
          <Typography as={"h1"} className={"max-w-[22rem] md:max-w-none"} variant={"display"}>
            {"هر سیتی کوین، یک قدم تا جایزه!"}
          </Typography>
          <Typography as={"p"} className={"mt-4 max-w-[21rem] md:max-w-none"} variant={"lead"}>
            {"با فعالیت‌های بانکی و همراهی با باشگاه مشتریان بانک شهر، سیتی کوین جمع کنید و آن را برای جوایز، تخفیف‌ها، قرعه‌کشی‌ها و فرصت‌های ویژه به کار بگیرید."}
          </Typography>
          <Button disabled variant={"callToAction"}>
            {"ورود به باشگاه مشتریان"}
            <span className={"grid size-8 shrink-0 place-items-center rounded-full bg-white"}>
              <Image alt={""} height={20} src={"/shahr/arrow.svg"} width={20} />
            </span>
          </Button>
        </div>
      </div>
      <div className={"landing-width grid gap-12 pt-7 pb-8 md:gap-10 md:pt-[1.0625rem]"}>
        {
          activityGroups.map((group, index) => {
            return <ActivityGroup group={group} intro={index === 0 ? intro : undefined} key={group.id} />;
          })
        }
      </div>
    </>
  );
}

function ActivityCards({
  numbers,
}: {
  numbers: number[];
}) {
  return (
    <ol className={"grid gap-4"}>
      {
        numbers.map((number) => {
          const iconSrc = number === 2 ? "/shahr/coin-card-two.svg" : number === 3 ? "/shahr/coin-card-three.svg" : undefined;

          return (
            <ActivityCard
              calculation={activitySample.calculation}
              key={number}
              limit={<CoinBadge amount={activitySample.monthlyLimit} iconSrc={iconSrc} />}
              number={persianNumber.format(number)}
              title={activitySample.title}
            />
          );
        })
      }
    </ol>
  );
}

function ActivityCell({
  children,
}: {
  children: ReactNode;
}) {
  return <span className={"block rounded-full bg-white/10 px-4 py-1.5"}>{children}</span>;
}

function ActivityGroup({
  group, intro,
}: {
  group: (typeof activityGroups)[number];
  intro?: ReactNode;
}) {
  const numbers = Array.from({
    length: group.count,
  }, (_, index) => {
    return group.first + index;
  });
  const titleId = `${group.id}-title`;

  return (
    <section aria-labelledby={titleId} className={"landing-part"}>
      {intro}
      <Typography as={"h3"} className={"mb-5 text-accent md:mb-3"} id={titleId} variant={"subheading"}>
        {group.title}
      </Typography>
      <div className={"md:hidden"}>
        <ActivityCards numbers={group.collapsible ? numbers.slice(0, 3) : numbers} />
        {
          group.collapsible && (
            <details className={"group/activities mt-4"}>
              <summary className={"flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 rounded-xl bg-[#382323] font-bold text-accent group-open/activities:mb-4 [&::-webkit-details-marker]:hidden"}>
                <span className={"group-open/activities:hidden"}>{"بیشتر"}</span>
                <span className={"hidden group-open/activities:inline"}>{"کمتر"}</span>
                <Image alt={""} className={"group-open/activities:rotate-180"} height={20} src={"/shahr/more-arrow.svg"} width={20} />
              </summary>
              <ActivityCards numbers={numbers.slice(3)} />
            </details>
          )
        }
      </div>
      <table aria-labelledby={titleId} className={"hidden w-full border-separate border-spacing-y-[0.45rem] text-start text-xs leading-normal md:table"}>
        <thead className={"[&_th]:ps-[1.125rem] [&_th]:pe-2 [&_th]:pb-2 [&_th]:text-start [&_th]:font-normal [&_th]:text-white/82 [&_th:last-child]:px-0 [&_th:last-child]:text-center"}>
          <tr>
            <th scope={"col"}><span className={"sr-only"}>{"شماره"}</span></th>
            <th scope={"col"}>{"عنوان فعالیت"}</th>
            <th scope={"col"}>{"نحوه محاسبه سیتی کوین"}</th>
            <th scope={"col"}>{"سقف ماهیانه"}</th>
          </tr>
        </thead>
        <tbody>
          {
            numbers.map((number) => {
              return (
                <tr key={number}>
                  <th className={"w-14 text-center"} scope={"row"}>{persianNumber.format(number)}</th>
                  <td className={"pe-3"}><ActivityCell>{activitySample.title}</ActivityCell></td>
                  <td className={"w-[21%] pe-3 text-center"}><ActivityCell>{activitySample.calculation}</ActivityCell></td>
                  <td className={"w-21"}><CoinBadge amount={activitySample.monthlyLimit} /></td>
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </section>
  );
}
