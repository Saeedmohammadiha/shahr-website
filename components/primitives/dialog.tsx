"use client";

import {
  type ReactElement, type ReactNode,
} from "react";
import {
  Dialog as BaseDialog,
} from "@base-ui/react/dialog";
import {
  Button,
} from "./button";

export function Dialog({
  children, closeLabel, title, trigger,
}: {
  children: ReactNode;
  closeLabel: string;
  title: string;
  trigger: ReactElement;
}) {
  return (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={trigger} />
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={"fixed inset-0 z-40 bg-black/70"} />
        <BaseDialog.Popup className={"fixed top-1/2 left-1/2 z-50 grid max-h-[85dvh] w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-[1.625rem] border border-white/15 bg-paper p-5 text-white shadow-2xl sm:p-6"}>
          <BaseDialog.Title className={"text-xl font-bold"}>{title}</BaseDialog.Title>
          {children}
          <BaseDialog.Close render={<Button className={"cursor-pointer justify-self-end px-5"} variant={"secondary"} />}>
            {closeLabel}
          </BaseDialog.Close>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
