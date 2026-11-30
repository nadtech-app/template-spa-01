/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { BookingButton } from "./booking";

export function Footer() {
  const c = site.contact;
  return (
    <footer className="bg-spa-footer bg-cover bg-center text-white" style={{ backgroundImage: `url(${site.footerBg})` }}>
      <div className="mx-auto max-w-[1440px] px-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-6">
          <img src={site.logoWhite} alt={site.name} className="h-10 w-auto" />
          <div className="flex gap-3">
            <Link href="/lien-he.html" className="inline-flex items-center gap-3 rounded-[10px] bg-white py-1.5 pr-1.5 pl-4 text-sm font-medium text-spa">Liên hệ<span className="grid size-8 place-items-center rounded-lg bg-spa text-white"><Mail className="size-4" /></span></Link>
            <BookingButton />
          </div>
        </div>
        <div className="grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 text-sm">
            <p className="font-heading text-lg font-semibold">{site.tagline}</p>
            <p>{c.company}</p>
            <p>Email: <a href={`mailto:${c.email}`} className="hover:text-spa">{c.email}</a></p>
            <p><a href={c.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-spa"><MapPin className="size-4" />Xem trên Google Maps</a></p>
            <div className="flex gap-2 pt-1">
              <a href={c.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-9 place-items-center rounded-full bg-white/10 font-bold hover:bg-spa">f</a>
              <a href={c.zalo} target="_blank" rel="noreferrer" aria-label="Zalo" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-spa"><MessageCircle className="size-4" /></a>
            </div>
          </div>
          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 font-heading text-lg font-semibold">{col.title}</p>
              <ul className="space-y-2 text-sm">{col.links.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-spa">{l.label}</Link></li>)}</ul>
            </div>
          ))}
          <div className="space-y-4 text-sm">
            <p className="font-heading text-lg font-semibold">Liên hệ với chúng tôi</p>
            <p className="flex gap-3"><Phone className="size-5 text-spa" /><span>Hotline<br /><a href={`tel:${c.phone}`} className="font-semibold">{c.phoneDisplay}</a></span></p>
            <p className="flex gap-3"><Mail className="size-5 text-spa" /><span>Gửi liên hệ<br /><a href={`mailto:${c.email}`} className="font-semibold">{c.email}</a></span></p>
            <p className="flex gap-3"><Clock className="size-5 text-spa" /><span>Giờ mở cửa<br /><span className="font-semibold">{c.hours}</span></span></p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-white/15 py-5 text-xs text-white/80">
          <p>{site.footer.copyright}</p>
          <p><a href={site.footer.credit.href} target="_blank" rel="noreferrer" className="hover:text-spa">{site.footer.credit.text}</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
        </div>
      </div>
    </footer>
  );
}
