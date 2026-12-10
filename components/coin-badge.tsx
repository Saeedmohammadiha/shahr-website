import Image from "next/image";

export function CoinBadge({
  activity, amount, iconSrc,
}: {
  activity?: boolean;
  amount: string;
  iconSrc?: string;
}) {
  const shape = activity ? "min-h-8.5 rounded-3xl ps-1 pe-5 align-top" : "min-h-8 rounded-full px-2";
  const iconSize = activity ? "h-[25.9998px] w-[25.3672px]" : "size-6.5";

  return (
    <span className={`inline-flex items-center gap-1 bg-[#eca20621] text-base/8 font-bold whitespace-nowrap text-coin ${shape}`} dir={"ltr"}>
      {
        iconSrc
          ? <Image alt={""} className={`${iconSize} shrink-0`} height={26} src={iconSrc} width={26} />
          : <span aria-hidden className={`${iconSize} shrink-0 bg-[url(/shahr/coin.svg)] bg-size-[100%_100%] bg-center bg-no-repeat`} />
      }
      {amount}
    </span>
  );
}
