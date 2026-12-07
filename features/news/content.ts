// The mock news cards repeat thumbnails, but each article has its own ID.
const newsThumbnails = {
  1: "studio",
  10: "city",
  11: "podcast",
  12: "studio",
  13: "studio",
  14: "city",
  15: "podcast",
  16: "studio",
  17: "studio",
  18: "city",
  19: "podcast",
  2: "newspaper",
  20: "studio",
  3: "city",
  4: "podcast",
  5: "studio",
  6: "city",
  7: "podcast",
  8: "studio",
  9: "studio",
} as const;

const sampleNewsBody = [
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  "چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.",
] as const;

export const newsArticles = Object.entries(newsThumbnails).map(([
  id,
  thumbnail,
]) => {
  return {
    body: sampleNewsBody,
    description: sampleNewsBody[0],
    id,
    image: `/shahr/news/${thumbnail}.webp`,
    readingTime: "۵ دقیقه زمان مطالعه",
    title: "لورم ایپسوم متن ساختگی",
  };
});

export type NewsArticle = (typeof newsArticles)[number];

export function getNewsArticle(id: string) {
  return newsArticles.find((article) => {
    return article.id === id;
  });
}

export function getNewsHref(id: string) {
  return `/news/${id}`;
}
