import Image from "next/image";
import { EVENT } from "@/content/event";

/** Highlight band for the main event partner, with their logo on a white tile (the logo has black lines). */
export default function MainPartner() {
  const p = EVENT.mainPartner;
  return (
    <div className="mb-[clamp(40px,5vw,64px)] grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] items-center gap-[clamp(20px,3vw,40px)] rounded-[22px] bg-deep px-[clamp(20px,4vw,48px)] py-[clamp(20px,3vw,32px)] text-white max-[980px]:grid-cols-[auto_minmax(0,1fr)] max-[560px]:grid-cols-1">
      <div className="grid w-[clamp(180px,18vw,240px)] place-items-center rounded-[18px] bg-white px-5 py-4 max-[560px]:w-full">
          <a href="https://www.choplifegaming.com/" target="_blank">
              <Image src={p.logo} alt={`${p.name} logo`} width={800} height={474} sizes="240px" className="h-auto w-full max-w-[220px]" />
          </a>

      </div>
      <div>
        <p className="eyebrow eyebrow-light">Main event partner · {p.year}</p>
        <p className="m-0 font-headline text-[clamp(32px,4vw,52px)] leading-none text-white uppercase">{p.name}</p>
      </div>
      <p className="m-0 max-w-[30em] text-[17px] text-[#cfe0d3] max-[980px]:col-span-full">
          Thank you to <a href="https://www.choplifegaming.com/" target="_blank" className="text-blue-600 underline">{p.name}</a>, main event partner of the {EVENT.firstTournament.slice(-4)} {EVENT.shortName}, for
        helping bring the first tournament to the pitch.
      </p>
    </div>
  );
}
