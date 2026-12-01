import {
  type ReactNode,
} from "react";
import {
  type Metadata,
} from "next";
import "./globals.css";
import {
  site,
} from "./site";

export const metadata: Metadata = {
  description: site.description,
  metadataBase: site.origin ? new URL(site.origin) : undefined,
  robots: site.origin
    ? undefined
    : {
        follow: true,
        index: false,
      },
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang={"en"}>
      <body>{children}</body>
    </html>
  );
}
