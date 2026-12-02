import Image from "next/image";
import { EVENT } from "@/content/event";
import { LEGACY_PHOTO } from "@/content/gallery";

const STATS = [
  { value: "6 May", label: "First tournament, 2026" },
  { value: EVENT.firstSummitDelegates, label: "Delegates at the 2026 summit" },
  { value: "Water", label: "Where 2026 proceeds go" },
];

export default function Legacy() {
  return (
    <section className="band bg-mist" id="impact">
      <div className="wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[clamp(28px,5vw,72px)] max-[820px]:grid-cols-1">
        <figure className="relative m-0 aspect-[5/4] overflow-hidden rounded-[22px] max-[820px]:aspect-[4/3]">
          <Image
            src={LEGACY_PHOTO.src}
            alt={LEGACY_PHOTO.alt}
            fill
            sizes="(max-width: 820px) 100vw, 50vw"
            className="object-cover"
            style={{ objectPosition: LEGACY_PHOTO.position }}
          />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-[14px] leading-tight font-semibold text-deep shadow-[0_4px_14px_rgba(0,0,0,.18)]">
            {LEGACY_PHOTO.caption}
          </figcaption>
        </figure>

        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mb-5">Where it all started.</h2>
          <p className="text-muted">
            On {EVENT.firstTournament} the first iGA Charity Tournament kicked off at {EVENT.venue} in {EVENT.city},
            closing a summit week that brought more than 3,000 delegates to the city.
          </p>
          <p className="mt-3.5 text-muted">
            Proceeds from 2026 remain directed to the water and sanitation initiative they were raised for. We will
            report on it separately from the 2027 projects.
          </p>

          <dl className="m-0 mt-7 grid grid-cols-3 gap-5 border-t-[3px] border-deep pt-5 max-[480px]:grid-cols-1 max-[480px]:gap-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-[clamp(34px,3.6vw,46px)] leading-none font-extrabold text-green">
                  {s.value}
                </dt>
                <dd className="m-0 mt-1.5 text-[15px] leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>

          {/* TODO(owner): replace with the verified 2026 project update when available */}
          <p className="mt-6">
            <span className="pill">2026 project update coming</span>
          </p>
        </div>
      </div>
    </section>
  );
}
