export const site = {
  name: "Setups Works UI",
  description: "The design language and React components behind every Setups Works product. Copy them, or add them with the shadcn CLI.",
  company: "https://setups.works",
  github: "https://github.com/Setups-Works/setups-works-ui",
};

/** Where this site is served. Registry items link to each other with it. Set NEXT_PUBLIC_SITE_URL to serve it from somewhere else. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://ui.setups.works" : "http://localhost:3100")).replace(/\/$/, "");
