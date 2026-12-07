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
  LandingHeader,
} from "../features/layout/header";
import {
  NewsContent,
} from "../features/news/news";
import {
  OtherContent,
} from "../features/other/other";
import {
  SpendContent,
} from "../features/spend-coin/spend";
import {
  site,
} from "./site";

const socialImage = site.homeUrl
  ? {
      alt: site.name,
      height: 630,
      url: new URL("/shahr/social-card.png", site.homeUrl).href,
      width: 1200,
    }
  : undefined;

export const metadata: Metadata = {
  alternates: site.homeUrl
    ? {
        canonical: site.homeUrl,
      }
    : undefined,
  openGraph: {
    description: site.description,
    images: socialImage,
    locale: "fa_IR",
    siteName: site.name,
    title: site.title,
    type: "website",
    url: site.homeUrl,
  },
  twitter: {
    card: "summary_large_image",
    description: site.description,
    images: socialImage,
    title: site.title,
  },
};

export default function Home() {
  const website = site.homeUrl
    ? {
        "@context": "https://schema.org",
        "@type": "WebSite",
        inLanguage: "fa",
        name: site.name,
        url: site.homeUrl,
      }
    : undefined;

  return (
    <>
      {
        website && (
          <script
            dangerouslySetInnerHTML={
              {
                __html: JSON.stringify(website).replace(/</g, "\\u003c"),
              }
            }
            type={"application/ld+json"}
          />
        )
      }
      <LandingExperience
        content={
          {
            earn: <EarnContent />,
            news: <NewsContent />,
            other: <OtherContent />,
            spend: <SpendContent />,
          }
        }
        header={<LandingHeader />}
      />
    </>
  );
}
