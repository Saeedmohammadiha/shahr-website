import {
  site,
} from "../../app/site";
import {
  Accordion,
} from "../../components/primitives/accordion";
import {
  Tabs,
} from "../../components/primitives/tabs";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  faqItems,
} from "./content";

export function OtherContent() {
  return (
    <div className={"landing-part landing-width pt-7 pb-8 md:pt-2.5"}>
      <Typography as={"h2"} className={"mb-12 md:mb-5"} variant={"sectionTitle"}>{"سایر"}</Typography>
      <Tabs
        defaultValue={"faq"}
        label={"سایر"}
        listClassName={"max-w-[38.625rem] grid-cols-[140fr_130fr_170fr_170fr] rounded-full max-md:flex max-md:min-w-max max-md:gap-2 max-md:[&>button]:px-4 max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:[&>button:not([data-active])]:border max-md:[&>button:not([data-active])]:border-white/10 max-md:[&>button:not([data-active])]:bg-white/8 max-md:[&>button:not([data-active])]:text-[#c2c2c2] max-md:[&>button[data-active]]:font-bold"}
        panelClassName={"mt-6"}
        sections={
          [
            {
              content: <Typography as={"p"} variant={"lead"}>{site.description}</Typography>,
              label: "درباره ما",
              value: "about",
            },
            {
              content: <Typography as={"p"} variant={"lead"}>{"اطلاعات تماس به زودی ارائه می‌شود."}</Typography>,
              label: "تماس با ما",
              value: "contact",
            },
            {
              content: <Typography as={"p"} variant={"lead"}>{"قوانین و مقررات به زودی ارائه می‌شود."}</Typography>,
              label: "قوانین و مقررات",
              value: "rules",
            },
            {
              content: <Accordion items={faqItems} />,
              label: "سوالات متداول",
              value: "faq",
            },
          ]
        }
      />
    </div>
  );
}
