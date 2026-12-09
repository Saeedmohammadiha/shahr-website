export interface NewsArticle {
  description: string;
  id: string;
  image?: string;
  sourceUrl: string;
  title: string;
}

export const newsArticles: readonly NewsArticle[] = [
  {
    description: "بانک شهر و شرکت‌های تابعه در نمایشگاه الکامپ، محصولات و راهکارهای خود در حوزه بانکداری دیجیتال و فناوری اطلاعات را معرفی کردند.",
    id: "1",
    sourceUrl: "https://www.shahr-bank.ir/fa/news/172948-حضور-بانک-شهر-شرکت.html",
    title: "حضور بانک شهر و شرکت‌های تابعه در بیست‌ونهمین نمایشگاه بین‌المللی الکامپ",
  },
  {
    description: "سهامداران بانک شهر می‌توانند برای پیگیری اطلاعات سهام و مطالبات خود از سامانه سجام، پورتال سهامداران یا ارتباط مستقیم با اداره سهام استفاده کنند.",
    id: "2",
    sourceUrl: "https://www.shahr-bank.ir/fa/news/167538-اعلام-کانال.html",
    title: "اعلام کانال‌های ارتباطی بانک شهر برای اطلاع‌رسانی به سهامداران",
  },
  {
    description: "بانک شهر امکان وکالتی کردن حساب را برای متقاضیان خرید خودروهای وارداتی از طریق سامانه اتونوین فراهم کرد.",
    id: "3",
    sourceUrl: "https://www.shahr-bank.ir/fa/news/166673-آمادگی-بانک-شهر-برای-وکالتی-کردن-حساب-های-متقاضیان-خرید-خودروهای-وارداتی-از-طریق-سامانه-اتونوین.html",
    title: "آمادگی بانک شهر برای وکالتی کردن حساب متقاضیان خرید خودروهای وارداتی از طریق اتونوین",
  },
  {
    description: "بانک شهر و شرکت‌های زیرمجموعه در نمایشگاه تراکنش ایران دستاوردهای خود را در حوزه بانکداری دیجیتال ارائه کردند و در نشست‌های تخصصی حضور یافتند.",
    id: "4",
    sourceUrl: "https://www.shahr-bank.ir/fa/news/197495-حضور-بانک-شهر-در-دوازدهمین-نمایشگاه.html",
    title: "حضور بانک شهر در دوازدهمین نمایشگاه «تراکنش ایران»",
  },
  {
    description: "بانک شهر دو گواهینامه بین‌المللی مرتبط با آموزش سازمانی و توسعه شایستگی‌های کارکنان را دریافت کرد.",
    id: "5",
    sourceUrl: "https://www.shahr-bank.ir/fa/news/209274-موفقیت-بانک-شهر-در-دریافت-گواهینامه.html",
    title: "دریافت گواهینامه‌های بین‌المللی ISO 10015 و ISO 29993 توسط بانک شهر",
  },
];

export function getNewsArticle(id: string) {
  return newsArticles.find((article) => {
    return article.id === id;
  });
}

export function getNewsHref(id: string) {
  return `/news/${id}`;
}
