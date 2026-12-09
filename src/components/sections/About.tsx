import Image from "next/image";
import { EVENT } from "@/content/event";
import { ABOUT_PHOTO } from "@/content/gallery";

const WHY = [
  {
    title: "It brings people together",
    body: "Players, officials, delegates and partners on one team sheet.",
    icon: (
      <>
        <circle cx="15" cy="16" r="7" fill="#169F40" />
        <circle cx="29" cy="16" r="7" fill="#1A3A28" />
        <path d="M4 38c1-8 6-12 11-12s10 4 11 12zM18 38c1-8 6-12 11-12s10 4 11 12z" fill="#BED630" />
      </>
    ),
  },
  {
    title: "It supports well-being",
    body: "A healthy, active close to the summit week.",
    icon: (
      <>
        <path d="M22 38S6 28 6 17a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 11-16 21-16 21z" fill="#169F40" />
        <path d="M10 22h7l3-6 4 10 3-4h7" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "It funds real projects",
    body: "Proceeds go to verified community projects, kept separate from event costs.",
    icon: (
      <>
        <rect x="6" y="10" width="32" height="26" rx="4" fill="#1A3A28" />
        <path d="M6 18h32" stroke="#BED630" strokeWidth="3" />
        <circle cx="22" cy="28" r="5" fill="#BED630" />
      </>
    ),
  },
];

const PURPOSE = [
  {
    label: "Our vision",
    body: "A gaming industry that leaves every host community healthier, better schooled and with safer water than it found it.",
  },
  {
    label: "Our mission",
    body: "To bring the industry, former professionals and partners onto one pitch each year, and turn that day into verified, openly reported support for water, education and health projects.",
  },
];

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap split">
        <div className="copy">
          <p className="eyebrow">
            <span>
              What is the <span className="nt">iGA</span> Charity Soccer Tournament
            </span>
          </p>
          <h2>Football with a bigger purpose.</h2>
          <p>
            The iGA Charity Soccer Tournament is the fundraising and engagement event of the {EVENT.organiser} community.
            After two busy summit days, delegates, partners and guests swap the conference floor for the pitch.
          </p>
          <p>
            Four mixed teams play a round-robin, followed by classification matches or a final as time allows. Drawn
            matches may go to penalties. Every team is set to receive a trophy and every player a medal, subject to
            approval.
          </p>
          <p>
            The first tournament was played on {EVENT.firstTournament} at {EVENT.venue}, with former professional
            players, coaches, officials and summit delegates.
          </p>

          {/* TODO(owner): confirm the wording of the vision and mission */}
          <div className="mt-7 grid grid-cols-2 gap-4 max-[1200px]:grid-cols-1 max-[820px]:grid-cols-2 max-[560px]:grid-cols-1">
            {PURPOSE.map((x) => (
              <div key={x.label} className="rounded-[14px] border-l-4 border-lime bg-mist px-5 py-4">
                <h3 className="mb-1.5 text-[22px] text-deep">{x.label}</h3>
                <p className="m-0 text-[16px] text-muted">{x.body}</p>
              </div>
            ))}
          </div>
        </div>
        <figure className="relative m-0 aspect-[3/2] overflow-hidden rounded-[18px]">
          <Image
            src={ABOUT_PHOTO.src}
            alt={ABOUT_PHOTO.alt}
            fill
            sizes="(max-width: 820px) 100vw, 50vw"
            className="object-cover"
          />
        </figure>
      </div>
      <div className="wrap mt-[clamp(32px,4vw,56px)] grid grid-cols-3 gap-4 max-[820px]:grid-cols-1">
        {WHY.map((w) => (
          <div key={w.title} className="grid grid-cols-[44px_1fr] items-start gap-3.5 rounded-[14px] bg-mist px-[22px] py-5">
            <svg viewBox="0 0 44 44" aria-hidden="true" className="size-11">
              {w.icon}
            </svg>
            <div>
              <h3 className="mb-1 text-[24px] text-deep">{w.title}</h3>
              <p className="text-[16px] text-muted">{w.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
