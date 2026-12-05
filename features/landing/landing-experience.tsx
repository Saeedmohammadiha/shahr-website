"use client";

import {
  useEffect, useRef, useState, type ReactNode,
} from "react";
import {
  gsap,
} from "gsap";
import {
  sections, type SectionId,
} from "../layout/content";
import {
  SectionNavigation,
} from "../layout/section-navigation";

interface LandingExperienceProps {
  content: Record<SectionId, ReactNode>;
  header: ReactNode;
}

export function LandingExperience({
  content, header,
}: LandingExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const navigate = useRef<((index: number) => void) | null>(null);
  const [
    active,
    setActive,
  ] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) {
      return;
    }

    const panels = Array.from(stage.querySelectorAll<HTMLElement>(".landing-panel"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = Math.max(0, panels.findIndex((panel) => {
      return `#${panel.id}` === window.location.hash;
    }));
    let transition: gsap.core.Timeline | undefined;
    let lastWheelTime = -Infinity;
    let hasUsedWheelGesture = false;
    let touch: {
      horizontalScroll: Element | null;
      index: number;
      x: number;
      y: number;
    } | undefined;

    function updateProgress() {
      const panel = panels[current];
      const range = panel.scrollHeight - panel.clientHeight;
      const progress = range > 0 ? Math.max(0, Math.min(1, panel.scrollTop / range)) : 0;
      root!.style.setProperty("--section-progress", String(progress * 100));
    }

    function canMove(direction: number) {
      const panel = panels[current];
      return direction > 0
        ? current < panels.length - 1 && panel.scrollHeight - panel.clientHeight - panel.scrollTop <= 1
        : current > 0 && panel.scrollTop <= 1;
    }

    function switchSection(next: number) {
      if (next === current || transition) {
        return;
      }

      const outgoing = panels[current];
      const incoming = panels[next];
      incoming.scrollTop = 0;

      function settle() {
        incoming.inert = false;
        if (outgoing.contains(document.activeElement) || document.activeElement?.closest(".section-navigation a")) {
          incoming.focus({
            preventScroll: true,
          });
        }
        outgoing.inert = true;
        incoming.removeAttribute("data-sliding");
        root!.removeAttribute("data-transitioning");
        current = next;
        setActive(next);
        updateProgress();
        transition?.revert();
        transition = undefined;
      }

      if (reducedMotion.matches) {
        settle();
        return;
      }

      const entry = next > current ? -100 : 100;
      incoming.setAttribute("data-sliding", "");
      root!.setAttribute("data-transitioning", "");
      transition = gsap.timeline({
        defaults: {
          duration: 0.32,
          ease: "power1.inOut",
        },
        onComplete: settle,
      }).fromTo(incoming, {
        xPercent: entry,
      }, {
        xPercent: 0,
      }, 0)
        .fromTo(outgoing, {
          xPercent: 0,
        }, {
          xPercent: -entry,
        }, 0);
    }

    function horizontalScroller(target: EventTarget | null) {
      return target instanceof Element ? target.closest("[data-horizontal-scroll]") : null;
    }

    function onWheel(event: WheelEvent) {
      const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (event.ctrlKey || ((isHorizontal || event.shiftKey) && horizontalScroller(event.target))) {
        return;
      }

      if (event.timeStamp - lastWheelTime > 140) {
        hasUsedWheelGesture = false;
      }
      lastWheelTime = event.timeStamp;
      if (transition || hasUsedWheelGesture) {
        return;
      }

      // Match the swipe direction: rightward input brings the next RTL panel in from the left.
      const distance = isHorizontal ? event.deltaX : event.deltaY;
      if (distance !== 0 && canMove(Math.sign(distance))) {
        hasUsedWheelGesture = true;
        switchSection(current + Math.sign(distance));
      }
    }

    function onTouchStart(event: TouchEvent) {
      const point = event.touches.item(0);
      touch = point && event.touches.length === 1
        ? {
            horizontalScroll: horizontalScroller(event.target),
            index: current,
            x: point.clientX,
            y: point.clientY,
          }
        : undefined;
    }

    function onTouchMove(event: TouchEvent) {
      const start = touch;
      const point = event.touches.item(0);
      if (start?.index !== current || !point || event.touches.length !== 1 || transition) {
        return;
      }

      const horizontal = point.clientX - start.x;
      const vertical = start.y - point.clientY;
      const isHorizontal = Math.abs(horizontal) > Math.abs(vertical);
      if (isHorizontal && start.horizontalScroll) {
        return;
      }

      const distance = isHorizontal ? horizontal : vertical;
      if (distance === 0 || !canMove(Math.sign(distance))) {
        // Measure the next gesture from the edge when a swipe reaches the end.
        start.x = point.clientX;
        start.y = point.clientY;
        return;
      }

      if (event.cancelable) {
        event.preventDefault();
      }
      if (Math.abs(distance) > 40) {
        touch = undefined;
        switchSection(current + Math.sign(distance));
      }
    }

    function clearTouch() {
      touch = undefined;
    }

    function onKeyDown(event: KeyboardEvent) {
      const panel = panels[current];
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey
        || (event.target !== panel && event.target !== document.body)) {
        return;
      }

      const isForward = event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey);
      const isBackward = event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey);
      const horizontal = event.key === "ArrowLeft" ? 1 : event.key === "ArrowRight" ? -1 : 0;
      if (horizontal !== 0 && !event.repeat && canMove(horizontal)) {
        event.preventDefault();
        switchSection(current + horizontal);
        return;
      }
      if (isForward || isBackward) {
        event.preventDefault();
        if (transition) {
          return;
        }
        const direction = isForward ? 1 : -1;
        if (!event.repeat && canMove(direction)) {
          switchSection(current + direction);
          return;
        }
        const amount = event.key.startsWith("Arrow") ? 40 : panel.clientHeight * 0.9;
        panel.scrollBy({
          top: isForward ? amount : -amount,
        });
      }
      else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        panel.scrollTop = event.key === "Home" ? 0 : panel.scrollHeight;
      }
    }

    navigate.current = switchSection;
    for (const [
      index,
      panel,
    ] of panels.entries()) {
      panel.inert = index !== current;
    }
    root.setAttribute("data-enhanced", "");
    setActive(current);

    const observer = new ResizeObserver(updateProgress);
    for (const panel of panels) {
      observer.observe(panel);
      if (panel.firstElementChild) {
        observer.observe(panel.firstElementChild);
      }
      panel.addEventListener("scroll", updateProgress, {
        passive: true,
      });
    }
    updateProgress();
    stage.addEventListener("wheel", onWheel, {
      passive: true,
    });
    stage.addEventListener("touchstart", onTouchStart, {
      passive: true,
    });
    stage.addEventListener("touchmove", onTouchMove, {
      passive: false,
    });
    stage.addEventListener("touchend", clearTouch);
    stage.addEventListener("touchcancel", clearTouch);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      navigate.current = null;
      observer.disconnect();
      transition?.revert();
      for (const panel of panels) {
        panel.inert = false;
        panel.removeAttribute("data-sliding");
        panel.removeEventListener("scroll", updateProgress);
      }
      root.removeAttribute("data-enhanced");
      root.removeAttribute("data-transitioning");
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", clearTouch);
      stage.removeEventListener("touchcancel", clearTouch);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    rootRef.current?.querySelector(".section-pill[aria-current]")?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [
    active,
  ]);

  return (
    <div
      className={
        "group/landing landing-backdrop relative isolate min-h-dvh pb-(--navigation-height) "
        + "[--header-height:calc(5.75rem+env(safe-area-inset-top))] [--navigation-height:calc(4.5rem+env(safe-area-inset-bottom))] "
        + "[--panel-height:calc(100dvh-var(--header-height)-var(--navigation-height))] md:[--header-height:5.875rem] md:[--navigation-height:7rem] "
        + "data-enhanced:grid data-enhanced:h-dvh data-enhanced:grid-cols-1 data-enhanced:grid-rows-[var(--header-height)_minmax(0,1fr)_var(--navigation-height)] data-enhanced:overflow-hidden data-enhanced:pb-0"
      }
      ref={rootRef}
    >
      {header}
      <main
        className={"group-data-enhanced/landing:relative group-data-enhanced/landing:grid group-data-enhanced/landing:min-h-0 group-data-enhanced/landing:grid-cols-1 group-data-enhanced/landing:grid-rows-1 group-data-enhanced/landing:overflow-clip"}
        ref={stageRef}
      >
        {
          sections.map(({
            id, label,
          }) => {
            return (
              <section
                aria-label={label}
                className={
                  "landing-panel focus-visible:-outline-offset-3 group-data-transitioning/landing:pointer-events-none "
                  + "group-data-enhanced/landing:col-start-1 group-data-enhanced/landing:row-start-1 group-data-enhanced/landing:min-h-0 group-data-enhanced/landing:min-w-0 "
                  + "group-data-enhanced/landing:touch-pan-y group-data-enhanced/landing:touch-pinch-zoom group-data-enhanced/landing:overflow-x-hidden group-data-enhanced/landing:overflow-y-auto group-data-enhanced/landing:overscroll-none group-data-enhanced/landing:scrollbar-none "
                  + "group-data-enhanced/landing:[&[inert]:not([data-sliding])]:invisible"
                }
                id={id}
                key={id}
                tabIndex={0}
              >
                <div className={"landing-panel-content"}>{content[id]}</div>
              </section>
            );
          })
        }
      </main>
      <SectionNavigation
        active={active}
        onNavigate={
          (index) => {
            if (!navigate.current) {
              return false;
            }

            navigate.current(index);
            return true;
          }
        }
      />
    </div>
  );
}
