export const site = {
  name: "Shahr Club",
  title: "Shahr Club",
  description: "",
  origin: process.env.SITE_URL
    ? new URL(process.env.SITE_URL).origin
    : undefined,
};
