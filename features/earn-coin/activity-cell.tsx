import {
  type ReactNode,
} from "react";

export function ActivityCell({
  children,
}: {
  children: ReactNode;
}) {
  return <span className={"block rounded-full bg-white/10 px-4 py-1.5"}>{children}</span>;
}
