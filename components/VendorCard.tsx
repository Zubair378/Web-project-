import type { Vendor } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";

export interface VendorCardProps {
  vendor: Vendor;
  note?: string;
}
o
export function VendorCard({
  vendor,
  note = "Estimated service cost · sample data",
}: VendorCardProps) {
  return (
    <article className="panel flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div className="eyebrow">{vendor.type}</div>
        <h2 className="my-3 font-serif text-[26px] font-normal leading-tight text-[#173943]">
          {vendor.name}
        </h2>
        <div className="flex items-center justify-between gap-3 font-sans text-xs text-[#355c61]">
          <span>★ {vendor.rating}</span>
          <StatusBadge label={vendor.status} />
        </div>
      </div>
      <div>
        <div className="gold-line my-5" />
        <p className="font-serif text-xl font-normal text-[#173943]">
          PKR {vendor.price.toLocaleString()}
        </p>
        <p className="muted sans mt-2 text-xs">{note}</p>
      </div>
    </article>
  );
}
