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
            <BaseAccordion.Item className={"border-t border-white/10 py-4 first:border-t-0 first:pt-0"} key={index} value={String(index)}>
              <BaseAccordion.Header>
                <BaseAccordion.Trigger className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-start text-base leading-8 font-semibold"}>
                  <span>{question}</span>
                  <span aria-hidden className={"grid h-[34px] w-12 shrink-0 place-items-center rounded-full border border-transparent bg-white/10 group-data-panel-open:border-[#a5a5a5]"}>
                    <span className={"relative size-6 transition-transform group-data-panel-open:rotate-45 before:absolute before:top-1/2 before:left-1/2 before:h-px before:w-3.5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-white after:absolute after:top-1/2 after:left-1/2 after:h-3.5 after:w-px after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-white"} />
                  </span>
                </BaseAccordion.Trigger>
              </BaseAccordion.Header>
              <BaseAccordion.Panel className={"overflow-hidden text-base leading-8"}>
                <p className={"pt-3 pb-2"}>{answer}</p>
              </BaseAccordion.Panel>
            </BaseAccordion.Item>
          );
        })
      }
    </BaseAccordion.Root>
  );
}
