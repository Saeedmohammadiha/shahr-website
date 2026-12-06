import {
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Typography,
} from "./primitives/typography";

interface StatusPageProps {
  actions?: ReactNode;
  code?: string;
  description: string;
  title: string;
}

export function StatusPage({
  actions, code, description, title,
}: StatusPageProps) {
  const homeLinkStyle = actions
    ? "border-white/25 bg-white/10 hover:bg-white/15"
    : "border-transparent bg-login hover:bg-[#bd1529]";

  return (
    <main className={"landing-backdrop relative isolate grid min-h-dvh place-items-center px-5 py-12 text-center"}>
      <div className={"grid w-full max-w-[32rem] justify-items-center"}>
        <Image alt={""} className={"mb-6 rounded-full border border-white/25 bg-white/10"} height={56} src={"/shahr/logo.webp"} width={56} />
        {
          code && (
            <p className={"mb-3 text-7xl leading-none font-bold text-[#ff8d97] tabular-nums sm:text-8xl"}>{code}</p>
          )
        }
        <Typography as={"h1"} variant={"display"}>{title}</Typography>
        <Typography as={"p"} className={"mt-3"} variant={"lead"}>{description}</Typography>
        <div className={"mt-8 flex flex-wrap justify-center gap-3"}>
          {actions}
          <Link className={`inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border px-6 text-sm font-bold text-white transition-colors ${homeLinkStyle}`} href={"/"}>
            {"بازگشت به صفحه اصلی"}
          </Link>
        </div>
      </div>
    </main>
  );
}
