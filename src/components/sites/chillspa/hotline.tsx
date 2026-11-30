import { PhoneCall } from "lucide-react";
import { site } from "@/lib/data";

export function Hotline({ light = false }: { light?: boolean }) {
  return (
    <a href={`tel:${site.contact.phone}`} className="flex items-center gap-2">
      <PhoneCall className="size-6 text-spa" />
      <span className="leading-tight">
        <span className={`block text-[11px] font-semibold ${light ? "text-white" : "text-black"}`}>CSKH</span>
        <span className="block text-lg font-bold text-spa">{site.contact.phoneDisplay}</span>
      </span>
    </a>
  );
}
