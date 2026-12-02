export const activityGroups = [
  {
    collapsible: true,
    count: 10,
    first: 1,
    id: "banking",
    title: "خدمات بانکی",
  },
  {
    collapsible: true,
    count: 12,
    first: 9,
    id: "other-banking",
    title: "سایر خدمات بانکی",
  },
  {
    collapsible: false,
    count: 5,
    first: 1,
    id: "non-banking",
    title: "فعالیت‌های غیر بانکی",
  },
] as const;

export const activitySample = {
  calculation: "هر افتتاح حساب حضوری ۱۰۰ سیتی کوین",
  monthlyLimit: "۱۰۰",
  title: "سیتی‌کوین‌ها فقط امتیاز نیستند، راهی برای دسترسی به تخفیف‌های ویژه، جوایز متنوع و تجربه‌های جذاب‌اند.",
};

export const persianNumber = new Intl.NumberFormat("fa-IR");
