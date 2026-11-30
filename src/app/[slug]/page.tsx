/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { author, contentPages, fmtDate, posts, site } from "@/lib/data";
import { PageHero, TwoCol } from "@/components/sites/chillspa/page-shell";
import { NewsCard } from "@/components/sites/chillspa/news";
import { BookingForm } from "@/components/sites/chillspa/booking";

const HOME = { label: "Trang chủ", href: "/" };
const SPECIAL: Record<string, string> = { "tin-tuc.html": "Tin tức", "lien-he.html": "Liên hệ" };

export const dynamicParams = false;
export const generateStaticParams = () => [...Object.keys(contentPages), ...Object.keys(SPECIAL)].map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = contentPages[slug];
  return { title: p?.title ?? SPECIAL[slug], description: p?.description || undefined };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "tin-tuc.html") return (
    <>
      <PageHero title="Tin tức" crumbs={[HOME, { label: "Tin tức", href: "/tin-tuc.html" }]} />
      <TwoCol><div className="grid gap-6 md:grid-cols-2">{posts.map((p) => <NewsCard key={p.slug} post={p} />)}</div></TwoCol>
    </>
  );
  if (slug === "lien-he.html") return <Contact />;
  const p = contentPages[slug];
  if (!p) notFound();
  return (
    <>
      <PageHero title={p.title} crumbs={p.breadcrumb} />
      <TwoCol withNews={p.type === "article"}>
        <article className="rounded-2xl bg-white p-6 md:p-10">
          {p.date && (
            <p className="mb-6 flex flex-wrap justify-end gap-3 text-xs">
              <span className="font-medium text-black">Tin tức</span>
              <span>Tác giả: <Link href={`/author/${author.slug}`} className="font-medium text-black">{author.name}</Link></span>
              <time dateTime={p.date}>Cập nhật lúc: {fmtDate(p.date)}</time>
            </p>
          )}
          <div className="rich" dangerouslySetInnerHTML={{ __html: p.html }} />
          {p.date && (
            <div className="mt-10 flex items-center gap-4 rounded-xl bg-spa-soft p-4">
              <img src={author.avatar} alt={author.name} className="size-14 rounded-full object-cover" />
              <div><Link href={`/author/${author.slug}`} className="font-heading font-semibold text-black">{author.name}</Link><p className="text-sm">{author.role}</p></div>
            </div>
          )}
        </article>
      </TwoCol>
    </>
  );
}

function Contact() {
  const c = site.contact;
  const cards = [
    { icon: MapPin, label: "Địa chỉ", body: <a href={c.mapUrl} target="_blank" rel="noreferrer">{c.company} — Xem trên Google Maps</a> },
    { icon: Phone, label: "Hotline (24/7)", body: <a href={`tel:${c.phone}`}>{c.phoneDisplay}</a> },
    { icon: Mail, label: "Email", body: <a href={`mailto:${c.email}`}>{c.email}</a> },
    { icon: Clock, label: "Thời gian làm việc", body: c.hours },
  ];
  return (
    <>
      <PageHero title="Liên hệ" crumbs={[HOME, { label: "Liên hệ", href: "/lien-he.html" }]} />
      <section className="bg-spa-bg py-12">
        <div className="mx-auto max-w-[1440px] space-y-6 px-4">
          <div className="grid gap-4 md:grid-cols-2">
            {cards.map(({ icon: Icon, label, body }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl bg-white p-5">
                <span className="grid size-12 place-items-center rounded-full bg-spa-soft text-spa"><Icon className="size-5" /></span>
                <div><p className="text-sm">{label}</p><p className="font-medium text-black">{body}</p></div>
              </div>
            ))}
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <iframe title="Bản đồ" src={c.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="min-h-96 w-full rounded-2xl border-0" />
            <div className="rounded-2xl bg-white p-6"><BookingForm title="Gửi liên hệ" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
