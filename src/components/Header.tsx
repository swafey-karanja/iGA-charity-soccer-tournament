import Mark from "@/components/Mark";
import { NAV } from "@/content/event";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white px-[max(5vw,16px)] py-6">
      <div className="wrap flex flex-wrap items-center gap-7 max-[480px]:flex-nowrap max-[480px]:gap-2.5">
        <Mark />
        <nav aria-label="Main" className="ml-auto flex flex-wrap gap-[18px] max-[860px]:hidden">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[15px] lg:text-[18px] font-semibold text-muted no-underline hover:text-green"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          className="btn pri max-[860px]:ml-auto max-[480px]:min-h-10 max-[480px]:px-3.5 max-[480px]:text-[15px]"
          href="#partners"
        >
          Partner with us
        </a>
      </div>
    </header>
  );
}
