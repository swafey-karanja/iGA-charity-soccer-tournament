import { PARTNERS } from "@/content/partners";
import MainPartner from "@/components/MainPartner";
import ReadMore from "@/components/ReadMore";
import EqualHeights from "@/components/EqualHeights";

export default function Partners() {
  return (
    <section className="band pt-0" id="partners">
      <div className="wrap">
        <MainPartner />
        <div className="head">
          <div>
            <p className="eyebrow">Get involved</p>
            <h2>Back the tournament.</h2>
          </div>
          <p>
            Four ways to get involved. Packages are tailored, so get in touch to talk through what fits your
            organisation.
          </p>
        </div>
        <EqualHeights className="grid grid-cols-4 items-start gap-4 max-[980px]:grid-cols-2 max-[480px]:grid-cols-1">
          {PARTNERS.map((p) => (
            <article key={p.title} className="flex flex-col gap-2.5 rounded-2xl border border-line p-6">
              {/* closed part of the card: same height across all cards */}
              <div data-eq className="flex flex-col gap-2.5">
                <h3 className="text-[24px] text-deep">{p.title}</h3>
                <p className="text-[16px] text-muted">{p.body}</p>
                <em className="mt-auto pt-2 text-[14px] font-semibold text-green not-italic">{p.tag}</em>
              </div>
              <ReadMore items={p.details} />
            </article>
          ))}
        </EqualHeights>
      </div>
    </section>
  );
}
