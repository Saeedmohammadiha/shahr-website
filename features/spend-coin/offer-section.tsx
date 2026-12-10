import {
  type ReactNode,
} from "react";
import {
  Typography,
} from "../../components/primitives/typography";

export function OfferSection({
  children, compact = false, description, id, title,
}: {
  children: ReactNode;
  compact?: boolean;
  description: string;
  id: string;
  title: string;
}) {
  return (
    <section aria-labelledby={id} className={"landing-part landing-width pt-7 pb-8 md:pt-2.5"}>
      <Typography as={"h2"} id={id} variant={"sectionTitle"}>
        {title}
      </Typography>
      <Typography as={"p"} className={"mt-3 min-h-[4.125rem] max-md:leading-[1.375rem] md:mt-4 md:min-h-16"} variant={"lead"}>
        {description}
      </Typography>
      <div className={compact ? "mt-13 md:mt-5" : "mt-6 md:mt-[4.6875rem]"}>{children}</div>
    </section>
  );
}
