import Clock from "@/components/Clock";
import { EVENT } from "@/content/event";

export default function Countdown() {
  return (
    <section className="band pb-0" id="matchday" aria-labelledby="ct">
      <div className="wrap grid grid-cols-[minmax(0,1fr)_auto] items-center gap-8 rounded-[22px] bg-[linear-gradient(120deg,var(--color-deep),#146b36)] p-[clamp(28px,4vw,52px)] text-white max-[820px]:grid-cols-1">
        <div>
          <p className="eyebrow eyebrow-light mt-2.5">Next tournament</p>
          <h2 id="ct" className="text-white">
            {EVENT.dateLong}.
          </h2>
          <p className="mt-2.5 text-[#cfe0d3]">
            The closing day of the iGA Summit week in {EVENT.city}. Kick-off time is proposed and subject to
            confirmation.
          </p>
        </div>
        <Clock targetISO={EVENT.kickoffISO} />
      </div>
    </section>
  );
}
