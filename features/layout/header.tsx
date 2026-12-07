import Image from "next/image";
import {
  site,
} from "../../app/site";
import {
  Button, buttonStyles,
} from "../../components/primitives/button";
import {
  SocialLinks,
} from "./social-links";

export function LandingHeader() {
  return (
    <header className={"landing-width sticky top-0 z-10 flex h-(--header-height) items-center justify-between pt-[calc(1.5rem+env(safe-area-inset-top))] md:pt-0 md:pb-0.5"}>
      <div className={"grid size-10.5 shrink-0 place-items-center rounded-full border border-white/26 bg-white/13 border-gradient"}>
        <Image alt={"باشگاه مشتریان بانک شهر"} height={40} loading={"eager"} src={"/shahr/logo.webp"} width={40} />
      </div>
      <div className={"flex items-center gap-2"}>
        {/* <Button aria-label={"پشتیبانی"} className={"size-12 cursor-pointer border-gradient"} disabled variant={"secondary"}>
          <Image alt={""} height={24} src={"/shahr/support.svg"} width={24} />
        </Button> */}
        <SocialLinks />
        {
          site.appUrl
            ? <a className={`${buttonStyles.primary} cursor-pointer border-gradient`} href={site.appUrl}>{"ورود"}</a>
            : <Button className={"cursor-not-allowed border-gradient"} disabled variant={"primary"}>{"ورود"}</Button>
        }
      </div>
    </header>
  );
}
