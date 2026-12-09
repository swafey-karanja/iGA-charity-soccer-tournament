/* Partnership categories. No prices or fundraising targets.
   `details` shows in the "Read more" panel of each card. */
export const PARTNERS: { title: string; body: string; tag: string; details: string[] }[] = [
  {
    title: "Headline sponsor",
    body: "Supports event delivery, with your brand on shirts, signage, digital channels and on stage.",
    tag: "Event delivery",
    details: [
      "Your brand on all four team kits, pitch-side signage and the match-day backdrop.",
      "Named in tournament announcements, social posts and on this website.",
      "On-stage acknowledgement at the awards ceremony.",
      "Covers the cost of running the event, kept separate from money given to projects.",
    ],
  },
  {
    title: "Charity partner",
    body: "Funds a named, approved project, with recognition on the website and agreed visibility.",
    tag: "Funds a project",
    details: [
      "Your gift goes to one named project that has passed needs assessment, due diligence and approval.",
      "Recognition on the project's published profile and on this website.",
      "Progress updates and reporting on how the money was used.",
    ],
  },
  {
    title: "Strategic partner",
    body: "Provides in-kind services such as medical cover, equipment, production, transport or venue.",
    tag: "In-kind support",
    details: [
      "Support the day with services instead of cash: medical cover, equipment, production, transport or venue.",
      "Acknowledged on this website and at the event in a way we agree together.",
    ],
  },
  {
    title: "Individual or corporate donor",
    body: "Gives any amount, with acknowledgement and updates on the project you support.",
    tag: "Any amount",
    details: [
      "Any amount is welcome; there is no minimum.",
      "Acknowledgement, if you would like it, and updates on the project you support.",
      "Online giving opens once the first 2027 project is approved.",
    ],
  },
];
