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
    <section aria-labelledby={id} className={"landing-part landing-width pt-3 pb-8 md:pt-[0.8125rem]"}>
      <Typography as={"h2"} className={"md:text-[2rem]"} id={id} variant={"heading"}>
        {title}
      </Typography>
      <Typography as={"p"} className={"mt-3 text-sm leading-6 md:text-lg md:leading-8"}>
        {description}
      </Typography>
      <div className={compact ? "mt-4" : "mt-6 md:mt-[4.6875rem]"}>{children}</div>
    </section>
  );
}
