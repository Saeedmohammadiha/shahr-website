"use client";

import {
  RuntimeError, runtimeErrorTitle,
} from "../features/errors/runtime-error";
import "./globals.css";

export default function GlobalError({
  retry,
}: {
  retry: () => void;
}) {
  return (
    <html dir={"rtl"} lang={"fa"}>
      <body className={"bg-paper text-ink"}>
        <title>{runtimeErrorTitle}</title>
        <RuntimeError retry={retry} />
      </body>
    </html>
  );
}
