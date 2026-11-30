import Link from "next/link";
import { ChevronRight, Headset } from "lucide-react";
import { posts, site } from "@/lib/data";
import { NewsMini } from "./news";

type Crumb = { label: string; href: string };

export function PageHero({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="relative bg-black bg-cover bg-center py-14 text-center text-white" style={{ backgroundImage: `url(${site.pageHeroBg})` }}>
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative mx-auto max-w-5xl px-4">
        <h1 className="font-heading text-3xl font-semibold md:text-4xl">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-4 inline-flex flex-wrap items-center gap-1 rounded-full bg-white px-4 py-1 text-xs text-black">
          {crumbs.map((c, k) => (
            <span key={c.href + k} className="flex items-center gap-1">
              {k > 0 && <ChevronRight className="size-3" />}
              {k === crumbs.length - 1 ? <span className="text-spa">{c.label}</span> : <Link href={c.href} className="hover:text-spa">{c.label}</Link>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}

const Box = ({ title, children }: { title?: string; children: React.ReactNode }) => (
  <div className="rounded-2xl bg-white p-6">
    {title && <p className="mb-5 border-b-2 border-spa pb-2 font-heading text-2xl font-semibold text-black w-fit">{title}</p>}
    {children}
  </div>
);

export function Sidebar({ withNews = false }: { withNews?: boolean }) {
  const c = site.contact;
  return (
    <aside className="space-y-6">
      <Box title="Dịch vụ">
        <ul className="space-y-3">{site.services.map((s) => <li key={s.href}><Link href={s.href} className="flex items-center gap-2 font-medium text-black hover:text-spa"><span className="text-spa">→</span>{s.label}</Link></li>)}</ul>
      </Box>
      {withNews && <Box title="Tin tức bên cạnh"><div className="space-y-4">{posts.map((p) => <NewsMini key={p.slug} post={p} />)}</div></Box>}
      <Box>
        <div className="space-y-3 text-center">
          <Headset className="mx-auto size-12 text-spa" />
          <h3 className="font-heading text-xl font-semibold text-black">Bạn cần hỗ trợ</h3>
          <a href={`tel:${c.phone}`} className="block rounded-[10px] bg-spa py-2.5 text-sm font-medium text-white">CSKH: {c.phoneDisplay}</a>
          <a href={`mailto:${c.email}`} className="block rounded-[10px] bg-spa-soft py-2.5 text-sm font-medium text-spa">{c.email}</a>
          <Link href="/lien-he.html" className="block rounded-[10px] bg-spa-soft py-2.5 text-sm font-medium text-spa">Liên hệ</Link>
        </div>
      </Box>
    </aside>
  );
}

export function TwoCol({ children, withNews }: { children: React.ReactNode; withNews?: boolean }) {
  return (
    <section className="bg-spa-bg py-12">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 xl:grid-cols-[2fr_1fr]">
        <div>{children}</div>
        <Sidebar withNews={withNews} />
      </div>
    </section>
  );
}
