/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fmtDate, posts } from "@/lib/data";

type Post = (typeof posts)[number];

export function NewsCard({ post }: { post: Post }) {
  const href = `/${post.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white">
      <Link href={href} className="overflow-hidden"><img src={post.image} alt={post.title} className="aspect-[3/2] w-full object-cover transition duration-500 hover:scale-105" /></Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs"><span className="font-medium text-spa">{post.category}</span><time dateTime={post.date}>{fmtDate(post.date)}</time></div>
        <h3 className="mt-2 font-heading text-lg leading-snug font-semibold text-black"><Link href={href} className="hover:text-spa">{post.title}</Link></h3>
        <p className="mt-2 line-clamp-3 text-sm">{post.excerpt}</p>
        <Link href={href} className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-spa">Xem chi tiết <ArrowRight className="size-4" /></Link>
      </div>
    </article>
  );
}

export function NewsMini({ post }: { post: Post }) {
  return (
    <Link href={`/${post.slug}`} className="flex gap-3 hover:text-spa">
      <img src={post.image} alt={post.title} className="aspect-[3/2] w-24 shrink-0 rounded-lg object-cover" />
      <span><time className="text-xs text-spa">{fmtDate(post.date)}</time><span className="mt-1 line-clamp-2 block text-sm font-medium text-black">{post.title}</span></span>
    </Link>
  );
}
