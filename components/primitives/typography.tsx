import {
  type ComponentPropsWithoutRef,
} from "react";

const typographyStyles = {
  display: "text-2xl/9 font-bold md:text-5xl/[1.4375]",
  heading: "text-2xl/[2.125rem] font-bold",
  lead: "text-sm/6 text-white md:text-lg/8",
  sectionTitle: "text-2xl/[2.125rem] font-bold md:text-[2rem]/[1.4375]",
  subheading: "text-lg/[1.625rem] font-bold md:text-2xl/[2.125rem]",
};

interface TypographyProps extends ComponentPropsWithoutRef<"p"> {
  as: "h1" | "h2" | "h3" | "p";
  variant?: keyof typeof typographyStyles;
}

export function Typography({
  as, className = "", variant, ...props
}: TypographyProps) {
  const Element = as;
  const styles = variant ? `${typographyStyles[variant]} ${className}`.trim() : className;

  return <Element {...props} className={styles || undefined} />;
}
