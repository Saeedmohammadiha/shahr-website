"use client";

import {
  type ReactNode,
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
  defaultValue, keepMounted, label, listClassName = "max-w-[41rem] auto-cols-fr grid-flow-col rounded-full", panelClassName = "mt-4", sections,
}: TabsProps) {
  return (
    <DirectionProvider direction={"rtl"}>
      <BaseTabs.Root defaultValue={defaultValue}>
        <div
          className={"max-md:overflow-x-auto max-md:overscroll-x-contain"}
          data-horizontal-scroll={""}
        >
          <BaseTabs.List
            aria-label={label}
            className={`grid w-full border border-white/10 bg-white/5 p-1 max-md:flex max-md:min-w-max ${listClassName}`}
          >
            {
              sections.map(({
                label: tabLabel, value,
              }) => {
                return (
                  <BaseTabs.Tab
                    className={"min-h-10 cursor-pointer rounded-full px-2 text-sm data-active:bg-white data-active:font-medium data-active:text-[#2c201e] max-md:flex-auto max-md:shrink-0 max-md:px-4 max-md:whitespace-nowrap max-md:focus-visible:-outline-offset-2 md:text-lg"}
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
