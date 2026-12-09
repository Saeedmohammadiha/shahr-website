import Image from "next/image";

export function CoinBadge({
  amount, iconSrc, plain,
}: {
  amount: string;
  iconSrc?: string;
  plain?: boolean;
}) {
  return (
    <span className={`inline-flex min-h-8 items-center justify-center gap-1 rounded-full px-2 text-sm font-bold whitespace-nowrap text-[#ffb518] ${plain ? "" : "bg-[#725019]/40"}`} dir={"ltr"}>
      {
        iconSrc
          ? <Image alt={""} className={"size-6.5 shrink-0"} height={26} src={iconSrc} width={26} />
          : <span aria-hidden className={"size-6.5 shrink-0 bg-[url(/shahr/coin.svg)] bg-size-[100%_100%] bg-center bg-no-repeat"} />
      }
      {amount}
    </span>
  );
}
