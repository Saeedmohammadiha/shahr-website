"use client";

import {
  useEffect, useRef, useState, type ReactNode,
} from "react";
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

interface SectionDestination {
  focusTarget?: boolean;
  fragment: string;
  index: number;
  target?: HTMLElement;
}

export function LandingExperience({
  content, header,
}: LandingExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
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
    const initial = resolveFragment(window.location.hash);
    let current = initial?.index ?? 0;
    let pending: SectionDestination | undefined;
    let transition: Animation[] | undefined;
    let lastWheelTime = -Infinity;
    let hasUsedWheelGesture = false;
    let touch: {
      horizontalScroll: Element | null;
      index: number;
      x: number;
      y: number;
    } | undefined;

    function resolveFragment(fragment: string): SectionDestination | undefined {
      if (!fragment || fragment === "#") {
        return {
          fragment: "",
          index: 0,
        };
      }

      let id: string;
      try {
        id = decodeURIComponent(fragment.slice(1));
      }
      catch {
        return undefined;
      }

      const target = document.getElementById(id);
      if (!target) {
        return undefined;
      }

      const index = panels.findIndex((panel) => {
        return panel.contains(target);
      });

      return index < 0
        ? undefined
        : {
            fragment,
            index,
            target,
          };
    }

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

    function showDestination({
      focusTarget, fragment, index, target,
    }: SectionDestination) {
      const panel = panels[index];
      if (target && target !== panel) {
        target.scrollIntoView({
          block: "start",
        });
        if (focusTarget && (target.tabIndex >= 0 || target.hasAttribute("tabindex"))) {
          target.focus({
            preventScroll: true,
          });
        }
      }
      else {
        panel.scrollTop = 0;
      }

      if (window.location.hash !== fragment) {
        const url = new URL(window.location.href);
        url.hash = fragment;
        window.history.replaceState(null, "", url);
      }
      updateProgress();
    }

    function stopTransition() {
      for (const animation of transition ?? []) {
        animation.onfinish = null;
        animation.cancel();
      }
      transition = undefined;
    }

    function navigateTo(destination: SectionDestination) {
      if (transition) {
        pending = destination;
        return;
      }

      const next = destination.index;
      if (next === current) {
        showDestination(destination);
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
        stopTransition();

        const nextDestination = pending;
        pending = undefined;
        if (nextDestination) {
          updateProgress();
          navigateTo(nextDestination);
        }
        else {
          showDestination(destination);
        }
      }

      if (reducedMotion.matches) {
        settle();
        return;
      }

      const entry = next > current ? -100 : 100;
      incoming.setAttribute("data-sliding", "");
      root!.setAttribute("data-transitioning", "");
      const options: KeyframeAnimationOptions = {
        duration: 320,
        easing: "cubic-bezier(0.455, 0.03, 0.515, 0.955)",
        fill: "both",
      };
      const incomingSlide = incoming.animate({
        transform: [
          `translateX(${entry}%)`,
          "translateX(0)",
        ],
      }, options);
      const outgoingSlide = outgoing.animate({
        transform: [
          "translateX(0)",
          `translateX(${-entry}%)`,
        ],
      }, options);
      transition = [
        incomingSlide,
        outgoingSlide,
      ];
      outgoingSlide.onfinish = settle;
    }

    function switchSection(index: number) {
      navigateTo({
        fragment: `#${panels[index].id}`,
        index,
      });
    }

    function onLocationChange() {
      const destination = resolveFragment(window.location.hash);
      if (destination) {
        navigateTo(destination);
      }
    }

    function onAnchorClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      const anchor = event.target instanceof Element ? event.target.closest("a[href^='#']") : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.hasAttribute("download")) {
        return;
      }

      const destination = resolveFragment(anchor.hash);
      if (destination) {
        event.preventDefault();
        navigateTo({
          ...destination,
          focusTarget: true,
        });
      }
    }

    function horizontalScroller(target: EventTarget | null) {
      const scroller = target instanceof Element ? target.closest("[data-horizontal-scroll]") : null;
      return scroller && scroller.scrollWidth > scroller.clientWidth ? scroller : null;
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
      if (Math.max(Math.abs(horizontal), Math.abs(vertical)) < 8) {
        return;
      }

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

    for (const [
      index,
      panel,
    ] of panels.entries()) {
      panel.inert = index !== current;
    }
    root.setAttribute("data-enhanced", "");
    setActive(current);
    if (initial) {
      showDestination(initial);
    }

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
    root.addEventListener("click", onAnchorClick);
    window.addEventListener("hashchange", onLocationChange);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onLocationChange);

    return () => {
      observer.disconnect();
      stopTransition();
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
      root.removeEventListener("click", onAnchorClick);
      window.removeEventListener("hashchange", onLocationChange);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onLocationChange);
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
      className={"group/landing landing-backdrop relative isolate min-h-dvh pb-(--navigation-height) [--header-height:calc(5.75rem+env(safe-area-inset-top))] [--navigation-height:calc(4.5rem+env(safe-area-inset-bottom))] [--panel-height:calc(100dvh-var(--header-height)-var(--navigation-height))] md:[--header-height:5.875rem] md:[--navigation-height:7rem] data-enhanced:grid data-enhanced:h-dvh data-enhanced:grid-cols-1 data-enhanced:grid-rows-[var(--header-height)_minmax(0,1fr)_var(--navigation-height)] data-enhanced:overflow-hidden data-enhanced:pb-0"}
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
                className={"landing-panel focus-visible:-outline-offset-3 group-data-transitioning/landing:pointer-events-none group-data-enhanced/landing:col-start-1 group-data-enhanced/landing:row-start-1 group-data-enhanced/landing:min-h-0 group-data-enhanced/landing:min-w-0 group-data-enhanced/landing:touch-pan-y group-data-enhanced/landing:touch-pinch-zoom group-data-enhanced/landing:overflow-x-hidden group-data-enhanced/landing:overflow-y-auto group-data-enhanced/landing:overscroll-none group-data-enhanced/landing:scrollbar-none group-data-enhanced/landing:[&[inert]:not([data-sliding])]:invisible"}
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
      <SectionNavigation active={sections[active].id} />
    </div>
  );
}
