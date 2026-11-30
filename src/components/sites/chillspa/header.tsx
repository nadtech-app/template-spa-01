"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/lib/data";
import { BookingButton } from "./booking";
import { Hotline } from "./hotline";

export function Header() {
  const overlay = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const dark = overlay && !scrolled;
  return (
    <header className={`${overlay ? "fixed" : "sticky"} inset-x-0 top-0 z-40 transition-colors ${dark ? "bg-transparent text-white" : "bg-white text-black shadow-sm"}`}>
      <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-6 px-4 lg:px-4">
        <button className="lg:hidden" aria-label="Mở menu" onClick={() => setOpen(true)}><Menu /></button>
        <Link href="/" aria-label={site.name}><img src={dark ? site.logoWhite : site.logo} alt={site.name} className="h-9 w-auto" /></Link>
        <ul className="hidden flex-1 items-center gap-8 text-[15px] font-medium lg:flex">
          {site.nav.map((n) => (
            <li key={n.href + n.label} className="group relative">
              <Link href={n.href} className="flex items-center gap-1 py-6 hover:text-spa">{n.label}{n.children && <ChevronDown className="size-4" />}</Link>
              {n.children && (
                <ul className="invisible absolute top-full left-0 min-w-56 rounded-xl bg-white p-2 text-black opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                  {n.children.map((c) => <li key={c.href}><Link href={c.href} className="block rounded-lg px-3 py-2 hover:bg-spa-soft hover:text-spa">{c.label}</Link></li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-6">
          <span className="hidden md:block"><Hotline light={dark} /></span>
          <BookingButton />
        </div>
      </nav>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-72 overflow-y-auto bg-white p-5 text-black" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Đóng menu" className="mb-4" onClick={() => setOpen(false)}><X /></button>
            <ul className="space-y-1">
              {site.nav.map((n) => (
                <li key={n.href + n.label}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block py-2 font-medium">{n.label}</Link>
                  {n.children?.map((c) => <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block py-1.5 pl-4 text-sm">{c.label}</Link>)}
                </li>
              ))}
            </ul>
            <div className="mt-6"><Hotline /></div>
          </div>
        </div>
      )}
    </header>
  );
}
