"use client";

import {
  useEffect, useRef, type ReactNode,
} from "react";
import {
  Collapsible as BaseCollapsible,
} from "@base-ui/react/collapsible";

export function Collapsible({
  children, className, collapsedLabel, expandedLabel, indicator,
}: {
  children: ReactNode;
  className: string;
  collapsedLabel: string;
  expandedLabel: string;
  indicator?: ReactNode;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const revealTrigger = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const observer = new ResizeObserver(() => {
      if (revealTrigger.current) {
        revealTrigger.current = false;
        triggerRef.current?.scrollIntoView({
          block: "nearest",
        });
      }
    });

    observer.observe(root);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <BaseCollapsible.Root
      onOpenChange={
        (open) => {
          revealTrigger.current = !open;
        }
      }
      ref={rootRef}
    >
      <BaseCollapsible.Panel keepMounted>
        {children}
      </BaseCollapsible.Panel>
      <BaseCollapsible.Trigger className={`group/collapsible ${className}`} ref={triggerRef} type={"button"}>
        <span className={"group-data-panel-open/collapsible:hidden"}>{collapsedLabel}</span>
        <span className={"hidden group-data-panel-open/collapsible:inline"}>{expandedLabel}</span>
        {indicator}
      </BaseCollapsible.Trigger>
    </BaseCollapsible.Root>
  );
}
