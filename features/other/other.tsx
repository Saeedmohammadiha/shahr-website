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
    <div className={"landing-part landing-width pt-4 pb-8 md:pt-2.5"}>
      <Typography as={"h2"} className={"mb-5 md:text-[2rem]"} variant={"heading"}>{"سایر"}</Typography>
      <Tabs
        defaultValue={"faq"}
        label={"سایر"}
        listClassName={"max-w-[38.625rem] grid-cols-4 rounded-full"}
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
