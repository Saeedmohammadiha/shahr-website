import {
  type ReactNode,
} from "react";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  sections, type SectionId,
} from "../layout/content";

const panelParts = {
  gallery: [],
  news: [],
  other: [
    "درباره ما",
    "تماس با ما",
    "قوانین و مقررات",
    "سوالات متداول",
  ],
} as const;

export function PanelContent({
  id,
}: {
  id: Exclude<SectionId, "earn" | "spend">;
}) {
  const label = sections.find((section) => {
    return section.id === id;
  })?.label;
  const parts: readonly string[] = panelParts[id];

  function renderPart(title: string, heading?: ReactNode) {
    return (
      <section className={"landing-part landing-width py-8"} key={title}>
        {heading}
        <Typography as={"h3"} variant={"subheading"}>{title}</Typography>
      </section>
    );
  }

  const heading = <Typography as={"h2"} className={"mb-6"} variant={"heading"}>{label}</Typography>;

  return parts.length > 0
    ? parts.map((title, index) => {
        return renderPart(title, index === 0 ? heading : undefined);
      })
    : (
        <div className={"landing-part landing-width py-8"}>
          {heading}
          <Typography as={"p"} variant={"lead"}>{"محتوایی برای نمایش وجود ندارد."}</Typography>
        </div>
      );
}
