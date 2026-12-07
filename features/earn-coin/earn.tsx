import Image from "next/image";
import {
  site,
} from "../../app/site";
import {
  Button, buttonStyles,
} from "../../components/primitives/button";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  ActivityGroup,
} from "./activity-group";
import {
  getEarnActivities,
} from "./data";

export async function EarnContent() {
  const {
    groups, sample,
  } = await getEarnActivities();
  const loginContent = (
    <>
      {"ورود به باشگاه مشتریان"}
      <span className={"grid size-8 shrink-0 place-items-center rounded-full bg-white"}>
        <Image alt={""} height={20} src={"/shahr/arrow.svg"} width={20} />
      </span>
    </>
  );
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
            fetchPriority={"high"}
            height={1033}
            loading={"eager"}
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
          {
            site.appUrl
              ? <a className={`${buttonStyles.callToAction} cursor-pointer`} href={site.appUrl}>{loginContent}</a>
              : <Button className={"cursor-not-allowed"} disabled variant={"callToAction"}>{loginContent}</Button>
          }
        </div>
      </div>
      <div className={"landing-width grid gap-12 pt-7 pb-8 md:gap-10 md:pt-[1.0625rem]"}>
        {
          groups.map((group, index) => {
            return <ActivityGroup group={group} intro={index === 0 ? intro : undefined} key={group.id} sample={sample} />;
          })
        }
      </div>
    </>
  );
}
