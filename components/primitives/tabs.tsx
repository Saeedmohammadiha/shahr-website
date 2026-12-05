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
  horizontalScroll?: boolean;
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
  defaultValue, horizontalScroll, keepMounted, label, listClassName = "max-w-[41rem] auto-cols-fr grid-flow-col rounded-full", panelClassName = "mt-4", sections,
}: TabsProps) {
  return (
    <DirectionProvider direction={"rtl"}>
      <BaseTabs.Root defaultValue={defaultValue}>
        <BaseTabs.List
          aria-label={label}
          className={`grid w-full border border-white/10 bg-white/5 p-1 ${listClassName}`}
          data-horizontal-scroll={horizontalScroll ? "" : undefined}
        >
          {
            sections.map(({
              label: tabLabel, value,
            }) => {
              return (
                <BaseTabs.Tab
                  className={"min-h-10 cursor-pointer rounded-full px-2 text-sm data-active:bg-white data-active:font-medium data-active:text-[#2c201e] md:text-lg"}
                  key={value}
                  value={value}
                >
                  {tabLabel}
                </BaseTabs.Tab>
              );
            })
          }
        </BaseTabs.List>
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
