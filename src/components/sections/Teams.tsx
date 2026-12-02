import Shirt from "@/components/Shirt";
import { TEAMS } from "@/content/teams";

export default function Teams() {
  return (
    <section className="band bg-mist" id="teams">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">The teams</p>
            <h2>Four teams. One cause.</h2>
          </div>
          <p>
            Mixed squads of former professionals, coaches and summit delegates. Rosters will be announced once team
            allocation is complete.
          </p>
        </div>
        <div className="grid grid-cols-4 gap-4 max-[980px]:grid-cols-2 max-[480px]:grid-cols-1">
          {TEAMS.map((t) => (
            <article key={t.name} className="rounded-2xl border border-line bg-white p-[22px]">
              <svg viewBox="-70 -60 140 120" aria-hidden="true" className="mb-3.5 block h-[150px] w-full">
                <Shirt
                  fill={t.fill}
                  trim={t.trim}
                  number={t.number}
                  stroke={t.fill.toLowerCase() === "#ffffff" ? "#9aa79f" : "rgba(0,0,0,.25)"}
                />
              </svg>
              <h3 className="text-deep">{t.name}</h3>
              <div className="mt-1 flex items-center gap-2 text-[15px] text-muted">
                <i className="size-3.5 flex-none rounded-full border border-[#9aa79f]" style={{ background: t.fill }} />
                {t.colour} kit · Swahili for {t.meaning}
              </div>
              <p className="mt-3 border-t border-line pt-3 text-[15px] text-muted">Squad: to be announced</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
