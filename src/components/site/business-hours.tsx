import { Clock3 } from "lucide-react";
import { businessHours } from "@/lib/site-config";

export function BusinessHours({ className = "" }: { className?: string }) {
  return <div className={`flex items-start gap-3 text-sm leading-6 text-[#41536c] ${className}`}>
    <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#006cdb]" aria-hidden />
    <div><p className="font-semibold text-[#08234a]">Opening hours</p><p>{businessHours.daysLabel}: {businessHours.timeLabel}</p><p>{businessHours.closureLabel}</p></div>
  </div>;
}
