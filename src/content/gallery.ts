export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, to keep faces in frame */
  position?: string;
};

/* Approved 2026 photos. Use `null` for an empty slot; it shows a "photo coming soon" placeholder.
   TODO(owner): confirm permission from the people shown before launch. */
export const PHOTOS: (Photo | null)[] = [
  { src: "/img/p1.jpg", alt: "Players in red kits and medals lift the trophy together at the 2026 awards", caption: "Trophy time", position: "50% 30%" },
  { src: "/img/p3.jpg", alt: "A player in a red kit strikes the ball on the grass pitch", caption: "Lining up a shot", position: "55% 50%" },
  { src: "/img/p2.jpg", alt: "Players in white kits cheer as they raise the trophy at night", caption: "Celebrating under the lights", position: "50% 8%" },
  { src: "/img/p7.jpg", alt: "Group photo of players, coaches and officials from all teams under the trees", caption: "Everyone who took part", position: "50% 55%" },
  { src: "/img/p5.jpg", alt: "A player in yellow dribbles past players in red during a match", caption: "Match action", position: "60% 60%" },
  { src: "/img/p4.jpg", alt: "Players in green kits share a laugh with a coach in a red Kenya jacket", caption: "A word from the touchline", position: "50% 40%" },
  { src: "/img/p6.jpg", alt: "Two players in white kits smile during a break in play", caption: "Between plays", position: "60% 40%" },
  { src: "/img/p8.jpg", alt: "Players in white and green kits chase the ball across the pitch", caption: "Chasing every ball", position: "50% 60%" },
];

export const HERO_PHOTO = {
  src: "/img/p3.jpg",
  alt: "A player in a red kit strikes the ball on the grass pitch at the 2026 tournament",
  position: "55% 50%",
};
export const HERO_INSET_PHOTO = {
  src: "/img/p6.jpg",
  alt: "Two players in white kits smile during a break in play",
  position: "60% 40%",
};
export const ABOUT_PHOTO = {
  src: "/img/p7.jpg",
  alt: "Group photo of players, coaches and officials from all teams at the 2026 tournament",
};

export const LEGACY_PHOTO = {
  src: "/img/p2.jpg",
  alt: "Players in white kits cheer as they raise the trophy at night at the 2026 tournament",
  caption: "Goan Gymkhana, 6 May 2026",
  position: "50% 20%",
};
