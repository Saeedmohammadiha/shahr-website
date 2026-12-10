import {
  type ReactNode,
} from "react";

export function ActivityCell({
  children, className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <td className={`rounded-3xl bg-[#d9d9d91a] px-5 align-middle ${className}`}>{children}</td>;
}
