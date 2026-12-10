"use client";

import {
  useEffect, useRef, type ReactNode,
} from "react";
import {
  DirectionProvider,
} from "@base-ui/react/direction-provider";
import {
  Tabs as BaseTabs,
} from "@base-ui/react/tabs";

interface TabsProps {
  defaultValue: string;
  keepMounted?: boolean;
  label: string;
  listClassName?: string;
  panelClassName?: string;
  sections: readonly {
    content: ReactNode;
    label: string;
    value: string;
  }[];
}

export function Tabs({
  defaultValue, keepMounted, label, listClassName = "max-w-[40.5rem] auto-cols-fr grid-flow-col rounded-full", panelClassName = "mt-4", sections,
}: TabsProps) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scroller.current;
    if (!container) {
      return;
    }

    const observer = new ResizeObserver(() => {
      const activeTab = container.querySelector("[role=tab][data-active]");
      if (!activeTab || container.scrollWidth <= container.clientWidth) {
        return;
      }

      const viewport = container.getBoundingClientRect();
      const tab = activeTab.getBoundingClientRect();
      container.scrollBy({
        left: Math.min(0, tab.left - viewport.left) + Math.max(0, tab.right - viewport.right),
      });
    });

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <DirectionProvider direction={"rtl"}>
      <BaseTabs.Root defaultValue={defaultValue}>
        <div
          className={"max-md:overflow-x-auto max-md:overscroll-x-contain"}
          data-horizontal-scroll={""}
          ref={scroller}
        >
          <BaseTabs.List
            aria-label={label}
            className={`grid w-full border border-white/10 bg-[#e8e8ed0d] p-[3px] ${listClassName}`}
          >
            {
              sections.map(({
                label: tabLabel, value,
              }) => {
                return (
                  <BaseTabs.Tab
                    className={"min-h-10 cursor-pointer rounded-full px-2 text-sm/5 whitespace-nowrap [font-feature-settings:'ss16'_1] data-active:bg-white data-active:font-medium data-active:text-[#2c201e] max-md:flex-auto max-md:shrink-0 max-md:px-4 max-md:focus-visible:-outline-offset-2 md:min-h-10.5 md:text-lg/[1.625rem]"}
                    key={value}
                    value={value}
                  >
                    {tabLabel}
                  </BaseTabs.Tab>
                );
              })
            }
          </BaseTabs.List>
        </div>
        {
          sections.map(({
            content, value,
          }) => {
            return <BaseTabs.Panel className={panelClassName} keepMounted={keepMounted} key={value} value={value}>{content}</BaseTabs.Panel>;
          })
        }
      </BaseTabs.Root>
    </DirectionProvider>
  );
}
