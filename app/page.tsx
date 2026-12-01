import {
  type Metadata,
} from "next";
import {
  site,
} from "./site";

export const metadata: Metadata = {
  alternates: site.origin
    ? {
        canonical: "/",
      }
    : undefined,
};

export default function Home() {
  return (
    <>
      <header className={"border-b border-line"}>
        <nav
          aria-label={"Main navigation"}
          className={"mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5"}
        >
        </nav>
      </header>
      <main className={"mx-auto max-w-6xl px-6"}>{"hello world"}</main>
      <footer className={"border-t border-line"}></footer>
    </>
  );
}
