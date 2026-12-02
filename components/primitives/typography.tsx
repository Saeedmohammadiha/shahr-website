import {
  type ComponentPropsWithoutRef,
} from "react";

const typographyStyles = {
  display: "text-[1.65rem] font-bold leading-[1.35] md:text-[clamp(1.75rem,3.34vw,3rem)]",
  heading: "text-2xl font-bold leading-[1.45]",
  lead: "text-sm leading-6 text-white/90 md:text-lg md:leading-8",
  subheading: "text-lg font-bold md:text-2xl",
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
