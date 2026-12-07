const appUrl = process.env.APP_URL?.trim();

export const site = {
  appUrl: appUrl === "" ? undefined : appUrl,
  description: "در باشگاه مشتریان بانک شهر با فعالیت‌های بانکی و غیربانکی سیتی کوین کسب کنید و از آن برای دریافت جوایز، تخفیف‌ها و شرکت در قرعه‌کشی‌ها استفاده کنید.",
  get homeUrl() {
    return this.origin ? new URL("/", this.origin).href : undefined;
  },
  icon: "/shahr/icon-512.png",
  name: "باشگاه مشتریان بانک شهر",
  origin: process.env.SITE_URL
    ? new URL(process.env.SITE_URL).origin
    : undefined,
  shortName: "باشگاه بانک شهر",
  title: "باشگاه مشتریان بانک شهر",
};
