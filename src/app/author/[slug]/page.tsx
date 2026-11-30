/* eslint-disable @next/next/no-img-element */
import { author, posts } from "@/lib/data";
import { PageHero } from "@/components/sites/chillspa/page-shell";
import { NewsCard } from "@/components/sites/chillspa/news";

export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: author.slug }];
export const metadata = { title: author.name };

export default function AuthorPage() {
  return (
    <>
      <PageHero title={author.name} crumbs={[{ label: "Trang chủ", href: "/" }, { label: author.name, href: `/author/${author.slug}` }]} />
      <section className="bg-spa-bg py-12">
        <div className="mx-auto max-w-[1440px] space-y-8 px-4">
          <div className="flex items-center gap-6 rounded-2xl bg-white p-6">
            <img src={author.avatar} alt={author.name} className="size-28 rounded-full object-cover" />
            <div><p className="font-heading text-2xl font-semibold text-black">{author.name}</p><p>{author.role}</p></div>
          </div>
          <p className="font-heading text-2xl font-semibold text-black">Bài viết liên quan</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <NewsCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
    </>
  );
}
