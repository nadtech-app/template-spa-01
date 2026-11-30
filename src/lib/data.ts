import site from "@/data/site.json";
import home from "@/data/home.json";
import posts from "@/data/posts.json";
import pages from "@/data/pages.json";
import author from "@/data/author.json";

export { site, home, posts, author };
export type Page = (typeof pages)[keyof typeof pages] & { date?: string; image?: string; author?: string };
export const contentPages = pages as Record<string, Page>;

export const fmtDate = (iso: string) => {
  const [d, t] = iso.split("T");
  return `${d.split("-").reverse().join("-")} ${t.slice(0, 5)}`;
};
