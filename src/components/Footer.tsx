import Mark from "@/components/Mark";
import { EVENT } from "@/content/event";

const EXPLORE = [
  ["#about", "About"],
  ["#teams", "Teams"],
  ["#causes", "Causes"],
  ["#impact", "Impact"],
  ["#gallery", "Gallery"],
] as const;

const h3 = "mb-3 font-sans text-[18px] leading-none font-bold tracking-normal text-white normal-case";
const ul = "m-0 grid list-none gap-2 p-0";
const link = "no-underline hover:text-lime";

export default function Footer() {
  return (
    <footer className="band bg-deep text-[15px] text-[#cfe0d3]">
      <div className="wrap grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-8 max-[820px]:grid-cols-2">
        <div className="max-[820px]:col-span-full">
          <Mark as="div" light />
          <p>
            A charity football tournament of the {EVENT.organiser} community. {EVENT.city}, {EVENT.dateLong}.
          </p>
        </div>
        <div>
          <h3 className={h3}>Explore</h3>
          <ul className={ul}>
            {EXPLORE.map(([href, label]) => (
              <li key={href}>
                <a className={link} href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={h3}>Get involved</h3>
          <ul className={ul}>
            <li>
              <a className={link} href="#partners">
                Sponsorship
              </a>
            </li>
            <li>
              <a className={link} href="#partners">
                Strategic partners
              </a>
            </li>
            <li>Donations open soon</li>
          </ul>
        </div>
        <div>
          <h3 className={h3}>Contact</h3>
          <ul className={ul}>
            <li>{EVENT.partnershipsTeam}</li>
            <li>
              <a className={link} href={`mailto:${EVENT.email}`}>
                {EVENT.email}
              </a>
            </li>
            <li>Summit: {EVENT.summit}</li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-9 flex flex-wrap justify-between gap-3.5 border-t border-[#2f5a40] pt-[18px] text-[14px]">
        <span>© 2027 iGA Charity Soccer Tournament</span>
        <span>Venue, kick-off and format are proposed and subject to confirmation.</span>
      </div>
    </footer>
  );
}
