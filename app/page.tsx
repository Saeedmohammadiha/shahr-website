import {
  type Metadata,
} from "next";
import {
  EarnContent,
} from "../features/earn-coin/earn";
import {
  LandingExperience,
} from "../features/landing/landing-experience";
import {
  PanelContent,
} from "../features/landing/panel-content";
import {
  LandingHeader,
} from "../features/layout/header";
import {
  SpendContent,
} from "../features/spend-coin/spend";
import {
  site,
} from "./site";

export const metadata: Metadata = {
  alternates: site.origin
    ? {
        canonical: "/",
      }
    : undefined,
  openGraph: {
    description: site.description,
    images: site.origin
      ? [
          {
            alt: site.name,
            height: 512,
            url: site.icon,
            width: 512,
          },
        ]
      : undefined,
    locale: "fa_IR",
    siteName: site.name,
    title: site.title,
    type: "website",
    url: site.origin ? "/" : undefined,
  },
  twitter: {
    card: "summary",
    description: site.description,
    images: site.origin
      ? [
          {
            alt: site.name,
            url: site.icon,
          },
        ]
      : undefined,
    title: site.title,
  },
};

export default function Home() {
  return (
    <LandingExperience
      content={
        {
          earn: <EarnContent />,
          gallery: <PanelContent id={"gallery"} />,
          news: <PanelContent id={"news"} />,
          other: <PanelContent id={"other"} />,
          spend: <SpendContent />,
        }
      }
      header={<LandingHeader />}
    />
  );
}
