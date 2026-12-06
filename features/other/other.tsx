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

const answer = "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است.";
const questions = [
  answer,
  answer,
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.",
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپراحان گرافیک است.",
  answer,
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت استفاده از طراحان گرافیک است.",
];

export function OtherContent() {
  return (
    <div className={"landing-part landing-width pt-4 pb-8 md:pt-2.5"}>
      <Typography as={"h2"} className={"mb-5 md:text-[2rem]"} variant={"heading"}>{"سایر"}</Typography>
      <Tabs
        defaultValue={"faq"}
        label={"سایر"}
        listClassName={"max-w-[38.625rem] grid-cols-2 rounded-3xl sm:grid-cols-4 sm:rounded-full"}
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
              content: (
                <Accordion items={
                  questions.map((question) => {
                    return {
                      answer: answer.repeat(4),
                      question,
                    };
                  })
                }
                />
              ),
              label: "سوالات متداول",
              value: "faq",
            },
          ]
        }
      />
    </div>
  );
}
