export const site = {
  description: "",
  name: "Shahr Club",
  origin: process.env.SITE_URL
    ? new URL(process.env.SITE_URL).origin
    : undefined,
  title: "Shahr Club",
};
