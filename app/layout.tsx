import {
  type ReactNode,
} from "react";
import {
  type Metadata,
} from "next";
import {
  version,
} from "../package.json";
import "./globals.css";
import {
  site,
} from "./site";

export const metadata: Metadata = {
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: site.name,
  },
  applicationName: site.name,
  description: site.description,
  icons: {
    apple: "/shahr/icon-192.png",
    shortcut: "/shahr/icon-192.png",
  },
  metadataBase: site.origin ? new URL(site.origin) : undefined,
  other: {
    "app-version": version,
    "apple-mobile-web-app-capable": "yes",
    "display-mode": "standalone",
    env: process.env.NODE_ENV,
    google: "notranslate",
  },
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
    <html dir={"rtl"} lang={"fa"}>
      <body className={"bg-paper text-ink"}>{children}</body>
    </html>
  );
}
