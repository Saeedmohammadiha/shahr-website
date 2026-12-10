"use client";

import {
  Accordion as BaseAccordion,
} from "@base-ui/react/accordion";

export function Accordion({
  items,
}: {
  items: readonly {
    answer: string;
    question: string;
  }[];
}) {
  return (
    <BaseAccordion.Root
      className={"max-md:grid max-md:gap-3"}
      defaultValue={
        [
          "0",
        ]
      }
      keepMounted
    >
      {
        items.map(({
          answer, question,
        }, index) => {
          return (
            <BaseAccordion.Item className={"border-white/10 max-md:rounded-[1.25rem] max-md:border max-md:border-white/5 max-md:bg-[#222] max-md:p-4 md:border-t md:py-4 md:first:border-t-0 md:first:pt-0"} key={index} value={String(index)}>
              <BaseAccordion.Header>
                <BaseAccordion.Trigger className={"group flex w-full cursor-pointer items-center justify-between gap-2 text-start text-sm/5.5 max-md:min-h-11 md:gap-4 font-semibold md:text-base/8"}>
                  <span>{question}</span>
                  <span aria-hidden className={"grid size-8 shrink-0 place-items-center rounded-full border border-transparent bg-white/6 md:h-8.5 md:w-12 md:bg-white/10 md:group-data-panel-open:border-[#a5a5a5]"}>
                    <span className={"relative size-6 motion-safe:transition-transform group-data-panel-open:rotate-45 before:absolute before:top-1/2 before:left-1/2 before:h-px before:w-3.5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-white after:absolute after:top-1/2 after:left-1/2 after:h-3.5 after:w-px after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-white"} />
                  </span>
                </BaseAccordion.Trigger>
              </BaseAccordion.Header>
              <BaseAccordion.Panel className={"overflow-hidden text-[0.8125rem]/5.5 max-md:text-[#a5a5a5] md:text-base/8"}>
                <p className={"max-md:mt-3 max-md:border-t max-md:border-white/5 max-md:pt-2 md:pt-3 md:pb-2"}>{answer}</p>
              </BaseAccordion.Panel>
            </BaseAccordion.Item>
          );
        })
      }
    </BaseAccordion.Root>
  );
}
