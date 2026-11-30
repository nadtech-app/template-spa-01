/* eslint-disable @next/next/no-img-element */
import { home } from "@/lib/data";
import { BookingButton, BookingForm } from "./booking";
import { Hotline } from "./hotline";
import { Counter, ServicesAccordion } from "./interactive";
import { NewsCard } from "./news";
import { site, posts } from "@/lib/data";

const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-heading text-3xl leading-tight font-semibold text-black md:text-5xl ${className}`}>{children}</h2>
);
const wrap = "mx-auto max-w-[1440px] px-4";

export function About() {
  const a = home.about;
  return (
    <section className="bg-spa-bg py-16 md:py-24">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
        <img src={a.image} alt={a.title} className="aspect-square w-full rounded-2xl object-cover" />
        <div>
          <H2>{a.title}</H2>
          <div className="mt-6 space-y-4">{a.paragraphs.map((p) => <p key={p.slice(0, 20)} dangerouslySetInnerHTML={{ __html: p }} />)}</div>
          <div className="mt-10 grid grid-cols-2 gap-8 text-center">
            {a.stats.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-4xl font-semibold text-spa md:text-5xl"><Counter value={s.value} />{s.suffix}</p>
                <p className="mt-1 italic">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const s = home.services;
  return (
    <section className="bg-spa-bg pb-16 md:pb-24">
      <div className={wrap}>
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <H2>{s.title}</H2>
          <p className="mt-5" dangerouslySetInnerHTML={{ __html: s.description }} />
        </div>
        <ServicesAccordion />
      </div>
    </section>
  );
}

export function Benefits() {
  const b = home.benefits;
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <H2>{b.title}</H2>
          <p className="mt-6">{b.description}</p>
          <ul className="mt-6 space-y-3">{b.items.map((i) => <li key={i} className="flex items-center gap-3 font-medium text-black/80"><span className="size-2 rounded-full bg-spa" />{i}</li>)}</ul>
          <div className="mt-8 flex flex-wrap items-center gap-6"><BookingButton /><Hotline /></div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-xl">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-spa/40" />
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-spa/30" />
          <img src={b.images[0]} alt="" className="absolute top-[18%] left-[8%] w-[45%] rounded-2xl object-cover shadow-xl" />
          <img src={b.images[1]} alt="" className="absolute right-[6%] bottom-[14%] w-[45%] rounded-2xl object-cover shadow-xl" />
        </div>
      </div>
    </section>
  );
}

export function Space() {
  const s = home.space;
  return (
    <section className="bg-spa-bg py-16 md:py-24">
      <div className={wrap}>
        <div className="mx-auto mb-10 max-w-3xl text-center"><H2>{s.title}</H2><p className="mt-5">{s.description}</p></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {s.images.map((src, k) => (
            <a key={src} href={src} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-xl">
              <img src={src} alt={`Không gian ${site.name} ${k + 1}`} className="aspect-square size-full object-cover transition duration-500 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  const p = home.pricing;
  return (
    <section className="py-16 md:py-24">
      <div className={wrap}>
        <div className="mx-auto mb-10 max-w-3xl text-center"><H2>{p.title}</H2><p className="mt-5">{p.description}</p></div>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {p.images.map((src, k) => (
            <a key={k} href={src} target="_blank" rel="noreferrer" className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[calc(33.333%-11px)]">
              <img src={src} alt={`Bảng giá ${site.name}`} className="w-full rounded-2xl" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const f = home.faq;
  return (
    <section className="bg-spa-bg py-16 md:py-24">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <H2>{f.title}</H2>
          <p className="mt-5">{f.description}</p>
          <div className="mt-8 space-y-3">
            {f.items.map((q, k) => (
              <details key={q.q} open={k === 0} className="group rounded-xl bg-white p-4 open:shadow-sm">
                <summary className="cursor-pointer list-none font-medium text-black marker:hidden after:float-right after:text-spa after:content-['+'] group-open:after:content-['−']">{q.q}</summary>
                <p className="mt-3 text-sm">{q.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6"><BookingButton /><Hotline /></div>
        </div>
        <img src={f.image} alt={site.name} className="aspect-[4/5] w-full rounded-2xl object-cover" />
      </div>
    </section>
  );
}

export function Testimonials() {
  const t = home.testimonials;
  return (
    <section className="py-16 md:py-24">
      <div className={wrap}>
        <div className="mx-auto mb-10 max-w-3xl text-center"><H2>{t.title}</H2><p className="mt-5">{t.description}</p></div>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {t.items.map((r) => (
            <figure key={r.avatar} className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-spa-soft p-6 sm:w-[45%] lg:w-[calc(33.333%-11px)]">
              <blockquote className="line-clamp-6 text-sm">{r.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="size-12 rounded-full object-cover" />
                <div><p className="font-heading font-semibold text-black">{r.name}</p><p className="text-xs"><span className="text-yellow-500">★★★★★</span> {r.date}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestNews() {
  return (
    <section className="bg-spa-bg py-16 md:py-24">
      <div className={wrap}>
        <H2 className="mb-10 text-center">{home.news.title}</H2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.slice(0, 6).map((p) => <NewsCard key={p.slug} post={p} />)}</div>
      </div>
    </section>
  );
}

export function BookingMap() {
  return (
    <section className="relative">
      <iframe title="Bản đồ" src={site.contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[560px] w-full border-0" />
      <div className="mx-auto max-w-[1440px] px-4 lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2">
        <div className="-mt-20 rounded-2xl bg-spa-soft p-6 shadow-xl lg:mt-0 lg:ml-auto lg:max-w-md">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
