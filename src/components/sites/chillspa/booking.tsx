"use client";
import { useEffect, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import { site } from "@/lib/data";

const EVENT = "open-booking";
export const openBooking = () => window.dispatchEvent(new Event(EVENT));

export function BookingButton({ className = "", label = "Đặt lịch ngay" }: { className?: string; label?: string }) {
  return (
    <button type="button" onClick={openBooking} className={`inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-[10px] bg-spa py-1.5 pr-1.5 pl-4 text-sm font-medium text-white transition hover:bg-spa-hover ${className}`}>
      {label}
      <span className="grid size-8 place-items-center rounded-lg bg-white text-spa"><CalendarDays className="size-4" /></span>
    </button>
  );
}

// No backend (JSON-only clone): the form composes an email to the contact address.
export function BookingForm({ title = "Đặt lịch hẹn", subtitle }: { title?: string; subtitle?: string }) {
  const [sent, setSent] = useState(false);
  const field = "w-full rounded-[10px] border border-pink-200 bg-white px-4 py-2.5 text-sm text-black outline-none focus:border-spa";
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = [...f.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
        window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Đặt lịch hẹn")}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <h3 className="font-heading text-2xl font-semibold text-black">{title}</h3>
      {subtitle && <p className="text-sm">{subtitle}</p>}
      <input name="Họ tên" required maxLength={100} placeholder="Họ tên (*)" aria-label="Họ tên" className={field} />
      <input name="Số điện thoại" required type="tel" maxLength={30} placeholder="Số điện thoại (*)" aria-label="Số điện thoại" className={field} />
      <input name="Email" type="email" maxLength={100} placeholder="Email" aria-label="Email" className={field} />
      <div className="grid grid-cols-2 gap-3">
        <input name="Ngày" type="date" aria-label="Ngày" className={field} />
        <input name="Giờ" type="time" aria-label="Giờ" className={field} />
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        {site.bookingServices.map((s) => (
          <label key={s} className="flex items-center gap-2"><input type="checkbox" name="Dịch vụ" value={s} className="accent-spa" />{s}</label>
        ))}
      </div>
      <button className="w-full rounded-[10px] bg-spa py-3 font-medium text-white transition hover:bg-spa-hover">Đặt lịch hẹn</button>
      {sent && <p className="text-sm text-spa-dark">Cảm ơn bạn! Chúng tôi sẽ liên hệ lại sớm.</p>}
    </form>
  );
}

export function BookingModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener(EVENT, on);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener(EVENT, on); window.removeEventListener("keydown", esc); };
  }, []);
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Đặt lịch hẹn" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setOpen(false)}>
      <div className="relative w-full max-w-lg rounded-2xl bg-spa-soft p-6" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Đóng" onClick={() => setOpen(false)} className="absolute top-3 right-3 rounded-full p-1 hover:bg-pink-100"><X className="size-5" /></button>
        <BookingForm subtitle="Vui lòng điền thông tin dưới đây để đặt lịch hẹn" />
      </div>
    </div>
  );
}
