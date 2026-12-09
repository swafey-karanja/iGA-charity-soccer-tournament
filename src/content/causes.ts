/**
 * The one project this section highlights: the one funded by the 6 May 2026 tournament.
 *
 * TODO(owner): fill in the project's real name, place and status, and the progress photos.
 * Only the facts already published on this site are filled in below
 * (2026 proceeds went to a water and sanitation project).
 */
export type ProgressPhoto = {
  /** Path under public/, e.g. /img/project/01.jpg. A missing file shows a placeholder tile. */
  src: string;
  alt: string;
  /** Short stage name, e.g. "Site before work". Leave empty until known. */
  caption: string;
  /** When the photo was taken, e.g. "June 2026". Leave empty until known. */
  date: string;
};

export const FEATURED_PROJECT = {
  tag: "Funded by the 2026 tournament",
  // TODO(owner): the project's real name.
  title: "Water & sanitation project",
  // TODO(owner): where it is, e.g. the community and county. Hidden while empty.
  location: "",
  body:
    "Proceeds from the first tournament on 6 May 2026 went to one water and sanitation project. " +
    "These photos follow the work from the first visit to the finished facility.",
  facts: [
    { label: "Raised at", value: "Goan Gymkhana, 6 May 2026" },
    { label: "Cause", value: "Water & sanitation" },
    // TODO(owner): e.g. "Completed, August 2026".
    { label: "Status", value: "Update coming" },
  ],
  // In time order, oldest first. Drop the files into public/img/project/.
  progress: [
    { src: "/img/project/01.jpg", alt: "", caption: "", date: "" },
    { src: "/img/project/02.jpg", alt: "", caption: "", date: "" },
    { src: "/img/project/03.jpg", alt: "", caption: "", date: "" },
    { src: "/img/project/04.jpg", alt: "", caption: "", date: "" },
  ] satisfies ProgressPhoto[],
};
