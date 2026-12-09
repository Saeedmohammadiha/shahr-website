import {
  type ReactNode,
} from "react";

export function ActivityCell({
  children, className = "", limit,
}: {
  children: ReactNode;
  className?: string;
  limit?: boolean;
}) {
  const fill = limit
    ? "w-25 border-x-1 bg-[#725019]/40 text-center"
    : "border-e-3 bg-white/10 px-4 py-1.5";

  return <td className={`rounded-full border-transparent bg-clip-padding align-middle ${fill} ${className}`}>{children}</td>;
}
