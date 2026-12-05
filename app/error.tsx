"use client";

import {
  RuntimeError,
} from "../features/errors/runtime-error";

export default function ErrorPage({
  retry,
}: {
  retry: () => void;
}) {
  return <RuntimeError retry={retry} />;
}
