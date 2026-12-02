export type Team = {
  name: string;
  /** English meaning of the Swahili name */
  meaning: string;
  colour: string;
  /** shirt fill */
  fill: string;
  /** collar and number colour */
  trim: string;
  number: number;
};

/* TODO(owner): rosters are "to be announced" until team allocation is complete. */
export const TEAMS: Team[] = [
  { name: "Simba", meaning: "lion", colour: "Red", fill: "#c8202f", trim: "#fff", number: 7 },
  { name: "Ndovu", meaning: "elephant", colour: "Black", fill: "#151515", trim: "#BED630", number: 10 },
  { name: "Chui", meaning: "leopard", colour: "White", fill: "#ffffff", trim: "#1A3A28", number: 9 },
  { name: "Mamba", meaning: "mamba", colour: "Green", fill: "#169F40", trim: "#fff", number: 11 },
];
