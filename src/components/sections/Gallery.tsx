import Image from "next/image";
import { PHOTOS } from "@/content/gallery";

/** Mosaic: the first photo is a 2×2 tile, the fourth is a wide tile; on phones the last one goes wide. */
function tileClass(i: number, count: number) {
  if (i === 0) return "col-span-2 row-span-2";
  if (i === 3) return "col-span-2 max-[720px]:col-span-1";
  if (i === count - 1) return "max-[720px]:col-span-2";
  return "";
}

function Camera() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="size-10">
      <rect x="4" y="11" width="32" height="22" rx="4" fill="none" stroke="#BED630" strokeWidth="2.5" />
      <circle cx="20" cy="22" r="6" fill="none" stroke="#BED630" strokeWidth="2.5" />
      <path d="M14 11l2-4h8l2 4" fill="none" stroke="#BED630" strokeWidth="2.5" />
    </svg>
  );
}

export default function Gallery() {
  return (
    <section className="band" id="gallery">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">On the pitch</p>
            <h2>Scenes from 2026.</h2>
          </div>
          <p>The first iGA Charity Soccer Tournament at Goan Gymkhana on 6 May 2026, from kick-off to the trophy lift.</p>
        </div>
        <div className="grid auto-rows-[clamp(150px,17vw,220px)] grid-cols-4 gap-3 max-[720px]:auto-rows-[150px] max-[720px]:grid-cols-2">
          {PHOTOS.map((p, i) => (
            <figure
              key={p ? p.src : `empty-${i}`}
              className={`relative m-0 overflow-hidden rounded-[14px] bg-[repeating-linear-gradient(90deg,#1a3a28_0_32px,#1f4430_32px_64px)] ${tileClass(i, PHOTOS.length)}`}
            >
              {p ? (
                <>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes={i === 0 || i === 3 ? "(max-width: 720px) 100vw, 50vw" : "(max-width: 720px) 50vw, 25vw"}
                    className="object-cover"
                    style={{ objectPosition: p.position ?? "50% 50%" }}
                  />
                  {p.caption && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(10,30,20,.85))] px-3.5 pt-6 pb-3 text-[15px] font-semibold text-white">
                      {p.caption}
                    </figcaption>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 grid place-items-center content-center gap-2 p-3 text-center text-[15px] font-semibold text-[#cfe0d3]">
                  <Camera />
                  <span>2026 photo coming soon</span>
                </div>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
