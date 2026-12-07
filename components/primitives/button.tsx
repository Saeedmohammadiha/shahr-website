import {
  type ComponentProps,
} from "react";
import {
  Button as BaseButton,
} from "@base-ui/react/button";

const headerButtonStyles = "grid min-h-12 shrink-0 place-items-center rounded-full border text-sm text-white";

export const buttonStyles = {
  callToAction: "mt-6 inline-flex min-h-12 min-w-[13.625rem] items-center justify-between gap-3 rounded-full bg-login py-1 ps-4 pe-1 font-bold shadow-[0_0_22px_rgb(235_30_49_/_30%)] md:min-w-[14.5625rem]",
  primary: `${headerButtonStyles} border-transparent bg-login px-6 font-bold`,
  secondary: `${headerButtonStyles} border-white/25 bg-white/10`,
  spendOffer: "flex min-h-9 w-full items-center justify-center gap-1 rounded-full bg-[#a0313b]/25 px-2 font-bold text-[#ff8d97]",
  walletConversion: "inline-flex min-h-11 items-center gap-2 rounded-full ps-2 text-start text-sm font-bold text-[#ff8d97] drop-shadow-[0_2px_12.5px_rgb(218_34_51_/_40%)] [font-feature-settings:'ss16'_1] md:gap-3 md:ps-6 md:pe-1 md:text-base",
};

interface ButtonProps extends Omit<ComponentProps<typeof BaseButton>, "className" | "nativeButton" | "render"> {
  className?: string;
  variant: keyof typeof buttonStyles;
}

export function Button({
  className = "", type = "button", variant, ...props
}: ButtonProps) {
  return <BaseButton {...props} className={`${buttonStyles[variant]} ${className}`.trim()} type={type} />;
}
