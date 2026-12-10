import Image from "next/image";
import {
  sections, type SectionId,
} from "./content";

const sectionWidths = {
  earn: "md:w-39 md:aria-[current=true]:w-51",
  news: "md:w-[7.0625rem] md:aria-[current=true]:w-[9.125rem]",
  other: "md:w-[6.5625rem] md:aria-[current=true]:w-[8.1875rem]",
  spend: "md:w-[10.9375rem] md:aria-[current=true]:w-[12.5625rem]",
};

const sectionImageStyles = "absolute h-auto opacity-48 grayscale group-aria-[current=true]/section:opacity-100 group-aria-[current=true]/section:grayscale-0";

export function SectionNavigation({
  active,
}: {
  active: SectionId;
}) {
  return (
    <nav
      aria-label={"بخش‌های باشگاه"}
      className={"section-navigation fixed inset-x-0 bottom-0 z-10 flex min-h-(--navigation-height) items-center bg-paper pb-[env(safe-area-inset-bottom)] before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-7 before:bg-linear-[transparent,var(--color-paper)] group-data-enhanced/landing:relative"}
    >
      <ul className={"landing-width flex items-center gap-3 overflow-x-auto py-1 scrollbar-none [&::-webkit-scrollbar]:hidden max-md:w-full max-md:touch-pan-x max-md:touch-pinch-zoom max-md:overscroll-x-contain max-md:px-5 md:gap-3 md:pb-6"}>
        {
          sections.map(({
            id: icon, label,
          }) => {
            const isActive = icon === active;
            const iconPosition = icon === "earn"
              ? "-top-[8%] -left-[140%] w-[400%] max-w-none"
              : `-bottom-[20%] w-full ${icon === "spend" ? "-left-[20%]" : "left-[0.2rem]"}`;
            const content = (
              <>
                <span
                  aria-hidden
                  className={"pointer-events-none absolute end-0 bottom-0 -z-10 hidden h-full overflow-hidden rounded-l-full [mask-image:linear-gradient(to_bottom,black_62%,transparent)] md:block md:w-13 md:group-aria-[current=true]/section:w-16"}
                >
                  <Image
                    alt={""}
                    className={`${sectionImageStyles} ${iconPosition}`}
                    height={icon === "earn" ? 192 : 64}
                    sizes={icon === "earn" ? "(min-width: 48rem) 256px, 160px" : undefined}
                    src={`/shahr/nav-${icon}.webp`}
                    width={icon === "earn" ? 256 : 64}
                  />
                  {
                    icon === "spend" && (
                      <Image alt={""} className={`${sectionImageStyles} right-0 bottom-0 w-[52%]`} height={32} src={"/shahr/ticket.webp"} width={32} />
                    )
                  }
                </span>
                {label}
                {
                  isActive && (
                    <svg aria-hidden className={"pointer-events-none absolute -inset-px size-[calc(100%+2px)] overflow-visible"} focusable={"false"}>
                      <rect
                        className={"size-[calc(100%-2px)] fill-none stroke-[#ffd4c1] stroke-2 [ry:calc(50%-1px)] [stroke-dasharray:var(--section-progress,0)_100]"}
                        pathLength={100}
                        x={1}
                        y={1}
                      />
                    </svg>
                  )
                }
              </>
            );

            return (
              <li className={"shrink-0"} key={icon}>
                <a
                  aria-current={isActive ? "true" : undefined}
                  className={`border-gradient section-pill group/section relative isolate flex min-h-12 items-center rounded-full border border-white/10 bg-white/[0.055] px-5 text-base/[1.4375rem] font-light whitespace-nowrap before:opacity-40 ${sectionWidths[icon]} aria-[current=true]:border-[#ffd4c1] aria-[current=true]:bg-linear-[208deg,#eb1d30,#5a0911_98%] aria-[current=true]:font-normal md:min-h-14.5 md:pe-0 md:ps-5 md:aria-[current=true]:min-h-16.5 md:aria-[current=true]:text-lg/[1.625rem]`}
                  href={`#${icon}`}
                >
                  {content}
                </a>
              </li>
            );
          })
        }
      </ul>
    </nav>
  );
}
