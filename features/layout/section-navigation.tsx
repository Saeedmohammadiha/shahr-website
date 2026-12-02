import Image from "next/image";
import {
  sections,
} from "./content";

const sectionWidths = {
  earn: "md:min-w-[12.75rem]",
  gallery: "md:min-w-[7.5625rem]",
  news: "md:min-w-[7.0625rem]",
  other: "md:min-w-[6.5625rem]",
  spend: "md:min-w-[10.9375rem]",
};

const sectionImageStyles = "absolute h-auto opacity-48 grayscale group-aria-[current=true]/section:opacity-100 group-aria-[current=true]/section:grayscale-0";

export function SectionNavigation({
  active, onNavigate,
}: {
  active: number;
  onNavigate: (index: number) => boolean;
}) {
  return (
    <nav
      aria-label={"بخش‌های باشگاه"}
      className={
        "fixed inset-x-0 bottom-0 z-10 flex min-h-(--navigation-height) items-center bg-paper pb-[env(safe-area-inset-bottom)] "
        + "before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-7 before:bg-linear-[transparent,var(--color-paper)] "
        + "group-data-enhanced/landing:relative"
      }
    >
      <ul className={"landing-width flex items-center gap-2.5 overflow-x-auto py-1 scrollbar-none md:justify-start md:gap-3 md:pb-3"}>
        {
          sections.map(({
            id: icon, label,
          }, index) => {
            const isActive = index === active;
            const iconPosition = icon === "earn"
              ? "-top-[8%] -left-[140%] w-[400%] max-w-none"
              : `-bottom-[20%] w-full ${icon === "spend" ? "-left-[20%]" : "left-[0.2rem]"}`;
            const content = (
              <>
                <span
                  aria-hidden
                  className={"pointer-events-none absolute end-0 bottom-0 -z-10 h-full w-10 overflow-hidden rounded-l-full [mask-image:linear-gradient(to_bottom,black_62%,transparent)] md:w-13 md:group-aria-[current=true]/section:w-16"}
                >
                  <Image
                    alt={""}
                    className={`${sectionImageStyles} ${iconPosition}`}
                    height={icon === "earn" ? 192 : 64}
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
                    <svg aria-hidden className={"pointer-events-none absolute -inset-px size-[calc(100%+2px)] -scale-x-100 overflow-visible"} focusable={"false"}>
                      <rect
                        className={"size-[calc(100%-2px)] fill-none stroke-[#fff3da] stroke-2 [stroke-dasharray:var(--section-progress,0)_100]"}
                        pathLength={100}
                        rx={30}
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
                  className={
                    `section-pill group/section relative isolate flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.055] pe-10 ps-3 text-xs whitespace-nowrap ${sectionWidths[icon]} `
                    + "aria-[current=true]:border-[#ff7683] aria-[current=true]:bg-linear-[195deg,#eb1d30,#790a16_95%] "
                    + "md:min-h-14 md:pe-13 md:ps-5 md:text-base md:aria-[current=true]:min-h-16 md:aria-[current=true]:pe-16 md:aria-[current=true]:text-[1.0625rem]"
                  }
                  href={`#${icon}`}
                  onClick={
                    (event) => {
                      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && onNavigate(index)) {
                        event.preventDefault();
                      }
                    }
                  }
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
