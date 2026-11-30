"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { home } from "@/lib/data";
import { BookingButton } from "./booking";

export function HeroSlider() {
  const slides = home.hero;
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000); return () => clearInterval(t); }, [slides.length]);
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);
  return (
    <section className="relative h-[560px] overflow-hidden bg-black md:h-[720px]" aria-roledescription="carousel">
      {slides.map((s, k) => (
        <div key={s.image} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={k !== i}>
          <img src={s.image} alt={s.title.join(" ")} className="size-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-center px-6 text-white md:px-16">
            <h2 className="max-w-3xl font-heading text-4xl leading-tight font-semibold md:text-6xl">{s.title.map((t) => <span key={t} className="block">{t}</span>)}</h2>
            <p className="mt-5 max-w-xl text-base md:text-lg">{s.text}</p>
            <Link href={s.cta.href} className="mt-8 inline-flex w-fit items-center gap-2 rounded-[10px] bg-spa px-5 py-3 font-medium hover:bg-spa-hover">{s.cta.label}<ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      ))}
      <button aria-label="Slide trước" onClick={() => go(-1)} className="absolute top-1/2 left-4 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white hover:bg-spa"><ChevronLeft /></button>
      <button aria-label="Slide sau" onClick={() => go(1)} className="absolute top-1/2 right-4 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white hover:bg-spa"><ChevronRight /></button>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((s, k) => <button key={s.image} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`size-2.5 rounded-full ${k === i ? "bg-white" : "bg-white/40"}`} />)}
      </div>
    </section>
  );
}

export function ServicesAccordion() {
  const items = home.services.items;
  const [a, setA] = useState(0);
  return (
    <div className="flex flex-col gap-4 lg:h-[520px] lg:flex-row">
      {items.map((s, k) => {
        const n = String(k + 1).padStart(2, "0");
        return k === a ? (
          <div key={s.href} className="grid flex-1 gap-5 rounded-2xl bg-spa-soft p-4 md:grid-cols-2">
            <div className="relative min-h-72 overflow-hidden rounded-xl">
              <img src={s.image} alt={s.title} className="absolute inset-0 size-full object-cover" />
              <BookingButton className="absolute inset-x-4 bottom-4 justify-between" />
            </div>
            <div className="relative flex flex-col">
              <span className="absolute top-0 right-2 font-heading text-6xl font-bold text-black/5">{n}</span>
              <h3 className="font-heading text-2xl font-semibold text-black">{s.title}</h3>
              <p className="mt-3 text-sm">{s.description}</p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-black/70">
                {s.steps.map((st) => <li key={st} className="flex gap-2"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-spa-bg text-spa"><Check className="size-3" /></span>{st}</li>)}
              </ul>
              <Link href={s.href} aria-label={`Xem chi tiết ${s.title}`} className="mt-auto ml-auto grid size-12 place-items-center rounded-full bg-spa text-white hover:bg-spa-hover"><ArrowUpRight /></Link>
            </div>
          </div>
        ) : (
          <button key={s.href} onClick={() => setA(k)} className="relative flex items-center justify-between overflow-hidden rounded-2xl bg-spa-dark/40 p-4 text-left text-white transition hover:bg-spa-dark/60 lg:w-[72px] lg:flex-col lg:py-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-spa"><ArrowUpRight className="size-5" /></span>
            <span className="font-heading text-xl font-semibold lg:[writing-mode:vertical-rl] lg:rotate-180">{s.title}</span>
            <span className="font-heading text-3xl font-bold text-white/30">{n}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const p = Math.min(1, (t - t0) / 1500); setV(Math.round(value * p)); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{v.toLocaleString("vi-VN")}</span>;
}
