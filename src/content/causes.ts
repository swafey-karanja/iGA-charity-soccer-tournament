export type CauseIcon = "water" | "education" | "health" | "community";

export const CAUSES: { title: string; body: string; icon: CauseIcon }[] = [
  {
    title: "Water & sanitation",
    body: "Boreholes, safe water, toilets, handwashing stations and repairs to existing facilities.",
    icon: "water",
  },
  {
    title: "Education",
    body: "Learning materials, school buildings, accessibility and equipment.",
    icon: "education",
  },
  {
    title: "Healthcare",
    body: "Medical equipment, support for health facilities and access to care.",
    icon: "health",
  },
  {
    title: "Community causes",
    body: "Other needs that pass assessment, due diligence and approval.",
    icon: "community",
  },
];
