import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link aria-label="Harmonize+, início" className="inline-flex shrink-0 items-center gap-2.5" href="/">
    <span className="brand-mark grid size-9 place-items-center rounded-[10px] text-sm font-black text-white">H+</span>
    <span className={`text-[18px] font-extrabold tracking-tight ${light ? "text-white" : "text-heading"}`}>Harmonize<span className={light ? "text-white" : "text-primary"}>+</span></span>
  </Link>;
}
